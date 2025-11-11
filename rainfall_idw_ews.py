#!/usr/bin/env python3
"""
IDW Rainfall Interpolation for Early Warning System
Adapted from Rawa Sebakung implementation
Uses PCH stations and DAS Sanggai boundary
"""

import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
from scipy.spatial.distance import cdist
import json
import os
from datetime import datetime, timedelta
import warnings
warnings.filterwarnings('ignore')

class RainfallIDW_EWS:
    def __init__(self):
        # Load DAS Sanggai boundary and calculate bounds
        self.boundary_data = self.load_boundary_data()
        
        # PCH Rainfall stations from early_warning_system.html
        self.stations = [
            {'id': 'PCH-01', 'name': 'Pemaluan', 'lat': -1.0, 'lng': 116.606},
            {'id': 'PCH-02', 'name': 'Pemaluan', 'lat': -0.919, 'lng': 116.601},
            {'id': 'PCH-03', 'name': 'Bukit Raya', 'lat': -0.922, 'lng': 116.661},
            {'id': 'PCH-04', 'name': 'Bukit Raya', 'lat': -0.899, 'lng': 116.712},
            {'id': 'PCH-05', 'name': 'Bukit Raya', 'lat': -0.919, 'lng': 116.751},
            {'id': 'PCH-06', 'name': 'Sungai Payang', 'lat': -0.777, 'lng': 116.718},
            {'id': 'PCH-07', 'name': 'Tengin Baru', 'lat': -0.819, 'lng': 116.81},
            {'id': 'PCH-08', 'name': 'Suko Mulyo', 'lat': -0.897, 'lng': 116.873},
            {'id': 'PCH-09', 'name': 'Suko Mulyo', 'lat': -0.904, 'lng': 116.89},
            {'id': 'PCH-10', 'name': 'Semoi Dua', 'lat': -0.981, 'lng': 116.881},
            {'id': 'PCH-11', 'name': 'Wonosari', 'lat': -0.977, 'lng': 116.809},
            {'id': 'PCH-12', 'name': 'Pemaluan', 'lat': -0.982, 'lng': 116.684},
        ]
        
        # Calculate bounds from stations and boundary
        station_lats = [s['lat'] for s in self.stations]
        station_lngs = [s['lng'] for s in self.stations]
        
        buffer = 0.05  # ~5km buffer
        self.bounds = {
            'north': max(station_lats) + buffer,
            'south': min(station_lats) - buffer,
            'east': max(station_lngs) + buffer,
            'west': min(station_lngs) - buffer
        }
        
        # Medium resolution grid (~100m spacing)
        self.grid_resolution = 0.001
        
        # Create output directory
        self.output_dir = os.path.join(os.path.dirname(__file__), 'rainfall_overlays_ews')
        os.makedirs(self.output_dir, exist_ok=True)
        
        # Create rainfall colormap
        self.create_rainfall_colormap()
        
    def load_boundary_data(self):
        """Load DAS Sanggai boundary from GeoJSON"""
        try:
            boundary_path = os.path.join(os.path.dirname(__file__), 'data', 'map', 'das_sanggai.geojson')
            with open(boundary_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception as e:
            print(f"Warning: Could not load boundary data: {e}")
            return None
    
    def create_rainfall_colormap(self):
        """Create rainfall intensity colormap"""
        # Match the isohyet legend from early_warning_system.html
        colors = [
            '#E8F4FD',    # 0 mm/jam - Tidak Hujan
            '#3498DB',    # 1-5 mm/jam - Ringan
            '#F1C40F',    # 5-10 mm/jam - Sedang
            '#E67E22',    # 10-20 mm/jam - Lebat  
            '#E74C3C',    # >20 mm/jam - Sangat Lebat
        ]
        
        self.rainfall_cmap = LinearSegmentedColormap.from_list(
            'rainfall_ews', colors, N=256
        )
    
    def generate_rainfall_data(self):
        """Generate realistic rainfall data for all PCH stations"""
        base_date = datetime.now()
        rainfall_data = {}
        
        for station in self.stations:
            station_id = station['id']
            rainfall_data[station_id] = {}
            
            # Station-specific characteristics
            elevation_factor = {
                'PCH-01': 1.05, 'PCH-02': 1.10, 'PCH-03': 1.15,
                'PCH-04': 1.20, 'PCH-05': 1.25, 'PCH-06': 1.30,
                'PCH-07': 1.15, 'PCH-08': 1.10, 'PCH-09': 1.05,
                'PCH-10': 1.12, 'PCH-11': 1.18, 'PCH-12': 1.08,
            }.get(station_id, 1.0)
            
            # Generate 11-day data (-5 to +5 days)
            for offset in range(-5, 6):
                date = base_date + timedelta(days=offset)
                date_key = date.strftime('%Y-%m-%d')
                
                if offset < 0:
                    # Historical data
                    seasonal_base = 15 + 10 * np.sin((date.timetuple().tm_yday / 365.0) * 2 * np.pi)
                    weather_pattern = np.random.gamma(2, 1) * 6
                    rainfall = seasonal_base + weather_pattern
                elif offset == 0:
                    # Current (nowcast)
                    rainfall = 12 + np.random.exponential(8)
                else:
                    # Forecast
                    forecast_uncertainty = 1.0 + (offset * 0.15)
                    base_forecast = 10 + np.random.gamma(2, 1) * 8
                    rainfall = base_forecast * forecast_uncertainty
                
                # Apply station-specific modifier
                rainfall *= elevation_factor
                
                # Add spatial correlation
                spatial_noise = np.random.normal(0, 2)
                rainfall += spatial_noise
                
                # Ensure reasonable bounds
                rainfall = max(0, min(rainfall, 50))
                
                rainfall_data[station_id][date_key] = round(rainfall, 1)
        
        return rainfall_data
    
    def idw_interpolation(self, points, values, grid_points, power=2.5):
        """IDW interpolation"""
        distances = cdist(grid_points, points)
        
        # Handle exact matches
        exact_matches = distances == 0
        distances[exact_matches] = 1e-10
        
        # Calculate weights
        weights = 1.0 / (distances ** power)
        
        # Handle exact matches
        for i, has_exact in enumerate(exact_matches.any(axis=1)):
            if has_exact:
                exact_idx = np.where(exact_matches[i])[0][0]
                weights[i, :] = 0
                weights[i, exact_idx] = 1
        
        # Normalize weights
        weight_sums = weights.sum(axis=1)
        weights = weights / weight_sums[:, np.newaxis]
        
        # Calculate interpolated values
        interpolated = np.dot(weights, values)
        
        return interpolated
    
    def create_interpolation_grid(self):
        """Create interpolation grid"""
        lats = np.arange(self.bounds['south'], self.bounds['north'], self.grid_resolution)
        lngs = np.arange(self.bounds['west'], self.bounds['east'], self.grid_resolution)
        
        lat_grid, lng_grid = np.meshgrid(lats, lngs, indexing='ij')
        grid_points = np.column_stack([lat_grid.ravel(), lng_grid.ravel()])
        
        return lat_grid, lng_grid, grid_points
    
    def apply_boundary_mask(self, lat_grid, lng_grid, rainfall_grid):
        """Apply DAS Sanggai boundary mask"""
        if not self.boundary_data:
            print("Warning: No boundary data available")
            return rainfall_grid
        
        try:
            from shapely.geometry import Polygon, MultiPolygon, Point
            from shapely.ops import unary_union
            
            polygons = []
            print(f"Processing {len(self.boundary_data['features'])} features...")
            
            for feature in self.boundary_data['features']:
                geom_type = feature['geometry']['type']
                print(f"Found geometry type: {geom_type}")
                
                if geom_type == 'MultiPolygon':
                    for polygon_coords in feature['geometry']['coordinates']:
                        exterior_coords = polygon_coords[0]
                        coords = [(coord[0], coord[1]) for coord in exterior_coords if len(coord) >= 2]
                        if len(coords) >= 3:
                            polygons.append(Polygon(coords))
                            
                elif geom_type == 'Polygon':
                    exterior_coords = feature['geometry']['coordinates'][0]
                    coords = [(coord[0], coord[1]) for coord in exterior_coords if len(coord) >= 2]
                    if len(coords) >= 3:
                        polygons.append(Polygon(coords))
            
            if not polygons:
                print("Warning: No valid polygons found")
                return rainfall_grid
            
            # Combine polygons
            boundary_polygon = unary_union(polygons) if len(polygons) > 1 else polygons[0]
            print(f"Created boundary polygon with bounds: {boundary_polygon.bounds}")
            
            # Create mask
            mask = np.zeros_like(rainfall_grid, dtype=bool)
            points_inside = 0
            
            lat_flat = lat_grid.ravel()
            lng_flat = lng_grid.ravel()
            
            for idx in range(len(lat_flat)):
                point = Point(lng_flat[idx], lat_flat[idx])
                if boundary_polygon.contains(point) or boundary_polygon.touches(point):
                    i, j = np.unravel_index(idx, lat_grid.shape)
                    mask[i, j] = True
                    points_inside += 1
                
                if idx % 10000 == 0:
                    print(f"Processing point {idx}/{len(lat_flat)} ({idx/len(lat_flat)*100:.1f}%)")
            
            print(f"Grid points inside boundary: {points_inside} / {mask.size} ({points_inside/mask.size*100:.1f}%)")
            
            # Apply mask
            masked_rainfall = rainfall_grid.copy()
            masked_rainfall[~mask] = np.nan
            
            return masked_rainfall
            
        except Exception as e:
            print(f"Error applying boundary mask: {e}")
            import traceback
            traceback.print_exc()
            return rainfall_grid
    
    def generate_rainfall_overlay(self, rainfall_data, date_key, day_offset):
        """Generate PNG overlay for specific date"""
        print(f"Generating overlay for {date_key} (offset: {day_offset})")
        
        # Get rainfall values for this date
        station_coords = []
        rainfall_values = []
        
        for station in self.stations:
            station_id = station['id']
            if date_key in rainfall_data[station_id]:
                station_coords.append([station['lat'], station['lng']])
                rainfall_values.append(rainfall_data[station_id][date_key])
        
        if len(station_coords) == 0:
            print(f"No data available for {date_key}")
            return None
        
        station_coords = np.array(station_coords)
        rainfall_values = np.array(rainfall_values)
        
        # Create interpolation grid
        lat_grid, lng_grid, grid_points = self.create_interpolation_grid()
        
        # Perform IDW interpolation
        interpolated_rainfall = self.idw_interpolation(
            station_coords, rainfall_values, grid_points, power=2.5
        )
        
        # Reshape to grid
        rainfall_grid = interpolated_rainfall.reshape(lat_grid.shape)
        
        # Apply DAS Sanggai boundary mask
        rainfall_grid = self.apply_boundary_mask(lat_grid, lng_grid, rainfall_grid)
        
        # Create figure with transparent background
        fig, ax = plt.subplots(figsize=(12, 10), dpi=150)
        fig.patch.set_alpha(0)
        ax.set_facecolor('none')
        
        # Mask low values and areas outside boundary
        rainfall_masked = np.ma.masked_where(
            (rainfall_grid < 0.1) | np.isnan(rainfall_grid), 
            rainfall_grid
        )
        
        # Plot with contours matching legend: 0, 1-5, 5-10, 10-20, >20 mm/jam
        levels = [0, 1, 5, 10, 15, 20, 25, 30, 40, 50]
        
        im = ax.contourf(
            lng_grid, lat_grid, rainfall_masked,
            levels=levels,
            cmap=self.rainfall_cmap,
            alpha=0.7,
            extend='max'
        )
        
        # Add station points
        scatter = ax.scatter(
            station_coords[:, 1], station_coords[:, 0],
            c=rainfall_values, 
            cmap=self.rainfall_cmap,
            s=60, 
            edgecolors='white',
            linewidth=1.5,
            zorder=10,
            alpha=0.9
        )
        
        # Set map bounds
        ax.set_xlim(self.bounds['west'], self.bounds['east'])
        ax.set_ylim(self.bounds['south'], self.bounds['north'])
        
        # Remove axes
        ax.set_xticks([])
        ax.set_yticks([])
        ax.axis('off')
        
        # Save as PNG with transparency
        filename = f'rainfall_day_{day_offset:+03d}_{date_key}.png'
        filepath = os.path.join(self.output_dir, filename)
        
        plt.savefig(
            filepath,
            bbox_inches='tight',
            pad_inches=0,
            transparent=True,
            dpi=150,
            format='png'
        )
        plt.close()
        
        print(f"Saved: {filename}")
        return filepath
    
    def generate_all_overlays(self):
        """Generate all 11 rainfall overlay images"""
        print("=" * 60)
        print("🌧️ Early Warning System - IDW Rainfall Generator")
        print("=" * 60)
        print(f"Using {len(self.stations)} PCH stations")
        print(f"DAS Sanggai boundary: {'Loaded' if self.boundary_data else 'Not found'}")
        print(f"Output directory: {self.output_dir}")
        print("=" * 60)
        
        print("\nGenerating 11-day rainfall data...")
        rainfall_data = self.generate_rainfall_data()
        
        # Save rainfall data as JSON
        json_path = os.path.join(self.output_dir, 'rainfall_data_ews.json')
        with open(json_path, 'w') as f:
            json.dump(rainfall_data, f, indent=2)
        print(f"Rainfall data saved to: {json_path}")
        
        base_date = datetime.now()
        generated_files = []
        
        print("\nGenerating IDW interpolation overlays...")
        for offset in range(-5, 6):
            date = base_date + timedelta(days=offset)
            date_key = date.strftime('%Y-%m-%d')
            
            filepath = self.generate_rainfall_overlay(rainfall_data, date_key, offset)
            if filepath:
                generated_files.append({
                    'offset': offset,
                    'date': date_key,
                    'filename': os.path.basename(filepath)
                })
        
        # Create index file for JavaScript
        index_data = {
            'bounds': self.bounds,
            'generated_files': generated_files,
            'stations': self.stations,
            'generation_time': datetime.now().isoformat()
        }
        
        index_path = os.path.join(self.output_dir, 'overlay_index_ews.json')
        with open(index_path, 'w') as f:
            json.dump(index_data, f, indent=2)
        
        print("\n" + "=" * 60)
        print(f"✅ Generated {len(generated_files)} rainfall overlay images")
        print(f"📁 Output directory: {self.output_dir}")
        print(f"📊 Index file: {index_path}")
        print(f"📋 Rainfall data: {json_path}")
        print("=" * 60)
        
        return generated_files

def main():
    """Main execution function"""
    # Create IDW processor
    idw_processor = RainfallIDW_EWS()
    
    # Generate all overlays
    generated_files = idw_processor.generate_all_overlays()
    
    print("\n🎯 Generation Complete!")
    print(f"Ready for integration with early_warning_system.html")
    print(f"Total files: {len(generated_files)} overlay images")

if __name__ == "__main__":
    main()
