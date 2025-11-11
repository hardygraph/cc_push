#!/usr/bin/env python3
"""
IDW Rainfall Interpolation for Early Warning System - 3 Modes
- NOWCAST: 13 hours (H-6 to H+6)
- NEARCAST: 7 periods every 3 hours (H+6 to H+24)
- FORECAST: 3 days (D+1 to D+3)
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

class RainfallIDW_MultiMode:
    def __init__(self):
        # Load DAS Sanggai boundary FIRST
        self.boundary_data = self.load_boundary_data()
        
        # PCH Rainfall stations from early_warning_system.html
        self.stations = {
            'PCH-01': (-1.0, 116.606),
            'PCH-02': (-0.919, 116.601),
            'PCH-03': (-0.922, 116.661),
            'PCH-04': (-0.899, 116.712),
            'PCH-05': (-0.919, 116.751),
            'PCH-06': (-0.777, 116.718),
            'PCH-07': (-0.819, 116.81),
            'PCH-08': (-0.897, 116.873),
            'PCH-09': (-0.904, 116.89),
            'PCH-10': (-0.981, 116.881),
            'PCH-11': (-0.977, 116.809),
            'PCH-12': (-0.982, 116.684),
        }
        
        # Calculate bounds from boundary file if available, otherwise use stations
        self.bounds = self.calculate_bounds_from_boundary()
        
        # Grid resolution (~100m spacing)
        self.grid_resolution = 0.001
        
        # Create output directories
        self.output_dirs = {
            'nowcast': 'rainfall_overlays_nowcast',
            'nearcast': 'rainfall_overlays_nearcast',
            'forecast': 'rainfall_overlays_forecast'
        }
        
        for mode_dir in self.output_dirs.values():
            os.makedirs(mode_dir, exist_ok=True)
        
        # Create colormap
        self.create_rainfall_colormap()
        
    def load_boundary_data(self):
        """Load boundary from batas.geojson"""
        try:
            boundary_path = os.path.join(os.path.dirname(__file__), 'data', 'map', 'batas.geojson')
            with open(boundary_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception as e:
            print(f"Warning: Could not load boundary data: {e}")
            return None
    
    def calculate_bounds_from_boundary(self):
        """Calculate bounds from batas.geojson to cover entire boundary area"""
        if self.boundary_data:
            try:
                features = self.boundary_data.get('features', [])
                if features:
                    geometry = features[0]['geometry']
                    coords = geometry['coordinates']
                    
                    # Extract all coordinates from polygon
                    all_coords = []
                    if geometry['type'] == 'Polygon':
                        for ring in coords:
                            all_coords.extend(ring)
                    elif geometry['type'] == 'MultiPolygon':
                        for polygon in coords:
                            for ring in polygon:
                                all_coords.extend(ring)
                    
                    if all_coords:
                        lons = [c[0] for c in all_coords]
                        lats = [c[1] for c in all_coords]
                        
                        # Add small buffer
                        buffer = 0.01
                        
                        bounds = {
                            'north': max(lats) + buffer,
                            'south': min(lats) - buffer,
                            'east': max(lons) + buffer,
                            'west': min(lons) - buffer
                        }
                        
                        print(f"✅ Bounds calculated from batas.geojson:")
                        print(f"   North: {bounds['north']:.4f}, South: {bounds['south']:.4f}")
                        print(f"   East: {bounds['east']:.4f}, West: {bounds['west']:.4f}")
                        
                        return bounds
            except Exception as e:
                print(f"⚠️ Error calculating bounds from boundary: {e}")
        
        # Fallback to station-based bounds
        print("⚠️ Using station-based bounds (boundary file not available)")
        lats = [coord[0] for coord in self.stations.values()]
        lngs = [coord[1] for coord in self.stations.values()]
        buffer = 0.05
        
        return {
            'north': max(lats) + buffer,
            'south': min(lats) - buffer,
            'east': max(lngs) + buffer,
            'west': min(lngs) - buffer
        }
    
    def create_rainfall_colormap(self):
        """Create rainfall intensity colormap matching user's color scheme"""
        # User's color scheme from attachment
        colors = [
            '#FF0000',  # Red - Sangat Lebat (>20 mm/jam)
            '#FF8C00',  # Orange - Lebat (10-20 mm/jam)
            '#FFD700',  # Yellow - Sedang (5-10 mm/jam)
            '#1E90FF',  # Blue - Ringan (1-5 mm/jam)
            '#D3D3D3',  # Light Gray - Tidak Hujan (0-1 mm/jam)
        ]
        # Reverse to go from low to high intensity
        colors_reversed = colors[::-1]
        self.rainfall_cmap = LinearSegmentedColormap.from_list('rainfall_custom', colors_reversed, N=256)
    
    def generate_rainfall_nowcast(self):
        """
        NOWCAST: 13 hours (H-6 to H+6)
        Returns: dict with hourly timestamps
        """
        base_time = datetime(2025, 11, 4, 14, 0)  # Current time: 14:00
        rainfall_data = {}
        
        print(f"\n🌧️  NOWCAST MODE - Generating 13 hours (H-6 to H+6)")
        
        for hour_offset in range(-6, 7):  # 13 hours total (H-6 to H+6)
            current_time = base_time + timedelta(hours=hour_offset)
            time_key = current_time.strftime('%Y-%m-%d_%H:00')
            
            station_rainfall = {}
            for station_id, coords in self.stations.items():
                lat, lon = coords
                hour = current_time.hour
                
                # Diurnal cycle: higher rainfall in afternoon
                time_factor = 1.5 if 13 <= hour <= 17 else (1.2 if 10 <= hour <= 12 else 0.8)
                
                # Spatial variation
                spatial_factor = 1 + 0.4 * np.sin(lat * 15) * np.cos(lon * 15)
                
                # Temporal evolution
                if hour_offset < -6:
                    base_rain = np.random.uniform(2, 10)
                elif -6 <= hour_offset < 0:
                    base_rain = np.random.uniform(5, 15)
                elif hour_offset == 0:
                    base_rain = np.random.uniform(8, 14)
                else:
                    base_rain = np.random.uniform(6, 13) - (hour_offset * 0.2)
                
                rainfall = max(0, base_rain * time_factor * spatial_factor)
                station_rainfall[station_id] = round(rainfall, 2)
            
            rainfall_data[time_key] = station_rainfall
            print(f"  ✓ {time_key} WIB")
        
        return rainfall_data
    
    def generate_rainfall_nearcast(self):
        """
        NEARCAST: 7 periods (H+6 to H+24, every 3 hours)
        Returns: dict with 3-hourly timestamps
        """
        base_time = datetime(2025, 11, 4, 14, 0)
        rainfall_data = {}
        
        print(f"\n🌦️  NEARCAST MODE - Generating 7 periods (H+6 to H+24, every 3 hours)")
        
        for period_idx in range(7):  # 7 periods total
            hour_offset = 6 + (period_idx * 3)  # H+6, H+9, H+12, ..., H+24
            current_time = base_time + timedelta(hours=hour_offset)
            time_key = current_time.strftime('%Y-%m-%d_%H:00')
            
            station_rainfall = {}
            for station_id, coords in self.stations.items():
                lat, lon = coords
                
                # Spatial variation
                spatial_factor = 1 + 0.35 * np.sin(lat * 12) * np.cos(lon * 12)
                
                # Temporal evolution (pattern based on offset from current time)
                if hour_offset < 12:
                    # First 12 hours (H+6 to H+18)
                    base_rain = np.random.uniform(8, 18)
                else:
                    # Last 6 hours (H+18 to H+24)
                    base_rain = np.random.uniform(7, 16)
                
                rainfall = max(0, base_rain * spatial_factor)
                station_rainfall[station_id] = round(rainfall, 2)
            
            rainfall_data[time_key] = station_rainfall
            print(f"  ✓ {time_key} WIB")
        
        return rainfall_data
    
    def generate_rainfall_forecast(self):
        """
        FORECAST: 3 days (D+1 to D+3)
        Returns: dict with daily timestamps
        """
        base_date = datetime(2025, 11, 4)
        rainfall_data = {}
        
        print(f"\n🌩️  FORECAST MODE - Generating 3 days (D+1 to D+3)")
        
        for day_offset in range(1, 4):  # 3 days total (D+1, D+2, D+3)
            current_date = base_date + timedelta(days=day_offset)
            date_key = current_date.strftime('%Y-%m-%d')
            
            station_rainfall = {}
            for station_id, coords in self.stations.items():
                lat, lon = coords
                
                # Spatial variation
                spatial_factor = 1 + 0.3 * np.sin(lat * 10) * np.cos(lon * 10)
                
                # Forecast pattern (3 days into future)
                if day_offset == 1:
                    # Tomorrow (D+1)
                    base_rain = np.random.uniform(12, 20)
                elif day_offset == 2:
                    # D+2: peak rainfall
                    base_rain = np.random.uniform(14, 24)
                else:
                    # D+3: decreasing
                    base_rain = np.random.uniform(10, 18)
                
                rainfall = max(0, base_rain * spatial_factor)
                station_rainfall[station_id] = round(rainfall, 2)
            
            rainfall_data[date_key] = station_rainfall
            print(f"  ✓ {date_key}")
        
        return rainfall_data
    
    def idw_interpolation(self, station_coords, station_values, grid_lat, grid_lon, power=2.5):
        """Inverse Distance Weighting interpolation"""
        points = np.array(station_coords)
        values = np.array(station_values)
        
        grid_points = np.column_stack([grid_lat.ravel(), grid_lon.ravel()])
        distances = cdist(grid_points, points)
        
        # Avoid division by zero
        distances = np.where(distances < 1e-10, 1e-10, distances)
        
        weights = 1 / (distances ** power)
        weights_sum = weights.sum(axis=1)
        
        interpolated = (weights * values).sum(axis=1) / weights_sum
        
        return interpolated.reshape(grid_lat.shape)
    
    def apply_boundary_mask(self, grid_lat, grid_lon, interpolated_values):
        """Apply boundary mask - ONLY show inside polygon (but full coverage inside)"""
        try:
            from shapely.geometry import Point, shape
            
            # Extract boundary polygon
            features = self.boundary_data.get('features', [])
            if not features:
                print("  ⚠️ No boundary features found - using full grid")
                return interpolated_values
            
            geometry = features[0]['geometry']
            polygon = shape(geometry)
            
            print(f"  🗺️  Applying boundary mask (inside polygon only)...")
            
            # Create mask - ONLY show values inside polygon
            mask = np.zeros_like(interpolated_values, dtype=bool)
            rows, cols = interpolated_values.shape
            
            points_checked = 0
            points_inside = 0
            
            # Check every grid point
            for i in range(rows):
                for j in range(cols):
                    point = Point(grid_lon[i, j], grid_lat[i, j])
                    is_inside = polygon.contains(point)
                    mask[i, j] = is_inside
                    
                    points_checked += 1
                    if is_inside:
                        points_inside += 1
            
            # Apply mask - set values outside polygon to NaN (transparent)
            masked_values = np.full_like(interpolated_values, np.nan)
            masked_values[mask] = interpolated_values[mask]
            
            percentage_inside = (points_inside / points_checked * 100) if points_checked > 0 else 0
            print(f"  ✅ Boundary mask applied: {points_inside:,}/{points_checked:,} points inside ({percentage_inside:.1f}%)")
            print(f"  🌧️  Interpolation ONLY inside polygon (outside = transparent)")
            
            return masked_values
            
        except ImportError:
            print("  ⚠️ Shapely not installed - using full grid")
            print("  💡 Install: py -m pip install shapely")
            return interpolated_values
        except Exception as e:
            print(f"  ⚠️ Error applying boundary mask: {e}")
            print("  ⏩ Using full grid")
            return interpolated_values
    
    def generate_overlay_image(self, rainfall_data, time_key, mode, output_dir):
        """Generate single overlay image for a timestamp"""
        # Create grid
        lat_grid = np.arange(self.bounds['south'], self.bounds['north'], self.grid_resolution)
        lon_grid = np.arange(self.bounds['west'], self.bounds['east'], self.grid_resolution)
        grid_lon, grid_lat = np.meshgrid(lon_grid, lat_grid)
        
        # Prepare station data
        station_coords = list(self.stations.values())
        station_values = [rainfall_data[time_key][sid] for sid in self.stations.keys()]
        
        # IDW interpolation
        interpolated = self.idw_interpolation(station_coords, station_values, grid_lat, grid_lon)
        
        # Apply boundary mask
        interpolated_masked = self.apply_boundary_mask(grid_lat, grid_lon, interpolated)
        
        # Create figure
        fig, ax = plt.subplots(figsize=(12, 10), dpi=150)
        ax.set_xlim(self.bounds['west'], self.bounds['east'])
        ax.set_ylim(self.bounds['south'], self.bounds['north'])
        ax.axis('off')
        
        # Plot interpolated data
        im = ax.contourf(
            grid_lon, grid_lat, interpolated_masked,
            levels=np.linspace(0, 25, 100),
            cmap=self.rainfall_cmap,
            alpha=0.75,
            extend='max'
        )
        
        plt.tight_layout(pad=0)
        
        # Save image
        filename = f"rainfall_{mode}_{time_key.replace(':', '-').replace(' ', '_')}.png"
        filepath = os.path.join(output_dir, filename)
        plt.savefig(filepath, transparent=True, bbox_inches='tight', pad_inches=0, dpi=150)
        plt.close()
        
        return filename
    
    def generate_all_modes(self):
        """Generate overlays for all three modes"""
        print("="*70)
        print("🌧️  IDW RAINFALL INTERPOLATION - 3 MODES")
        print("="*70)
        
        modes_config = {
            'nowcast': {
                'generator': self.generate_rainfall_nowcast,
                'dir': self.output_dirs['nowcast'],
                'description': 'NOWCAST (13h: H-6 to H+6)'
            },
            'nearcast': {
                'generator': self.generate_rainfall_nearcast,
                'dir': self.output_dirs['nearcast'],
                'description': 'NEARCAST (7 periods: H+6 to H+24)'
            },
            'forecast': {
                'generator': self.generate_rainfall_forecast,
                'dir': self.output_dirs['forecast'],
                'description': 'FORECAST (3 days: D+1 to D+3)'
            }
        }
        
        all_results = {}
        
        for mode, config in modes_config.items():
            print(f"\n{'='*70}")
            print(f"🎯 Processing: {config['description']}")
            print(f"{'='*70}")
            
            # Generate rainfall data
            rainfall_data = config['generator']()
            
            # Save rainfall data JSON
            rainfall_json_path = os.path.join(config['dir'], f'rainfall_data_{mode}.json')
            with open(rainfall_json_path, 'w', encoding='utf-8') as f:
                json.dump(rainfall_data, f, indent=2, ensure_ascii=False)
            print(f"\n💾 Saved: {rainfall_json_path}")
            
            # Generate overlay images
            print(f"\n🖼️  Generating overlay images...")
            overlay_index = {
                'mode': mode,
                'bounds': self.bounds,
                'generated': datetime.now().isoformat(),
                'files': []
            }
            
            for idx, time_key in enumerate(sorted(rainfall_data.keys()), 1):
                filename = self.generate_overlay_image(rainfall_data, time_key, mode, config['dir'])
                
                overlay_index['files'].append({
                    'timestamp': time_key,
                    'filename': filename,
                    'index': idx - 1
                })
                
                print(f"  ✓ [{idx}/{len(rainfall_data)}] {filename}")
            
            # Save overlay index
            index_path = os.path.join(config['dir'], f'overlay_index_{mode}.json')
            with open(index_path, 'w', encoding='utf-8') as f:
                json.dump(overlay_index, f, indent=2, ensure_ascii=False)
            print(f"\n📋 Saved: {index_path}")
            
            all_results[mode] = {
                'total_overlays': len(rainfall_data),
                'output_dir': config['dir'],
                'index_file': index_path,
                'data_file': rainfall_json_path
            }
        
        # Print summary
        print("\n" + "="*70)
        print("✅ GENERATION COMPLETE!")
        print("="*70)
        
        for mode, results in all_results.items():
            print(f"\n🎯 {mode.upper()}:")
            print(f"   📁 Directory: {results['output_dir']}")
            print(f"   🖼️  Overlays: {results['total_overlays']} images")
            print(f"   📊 Index: {results['index_file']}")
            print(f"   📋 Data: {results['data_file']}")
        
        print("\n" + "="*70)
        print("🎯 NEXT STEPS:")
        print("   1. Integrate JavaScript loader for each mode")
        print("   2. Update timeline controls to switch between modes")
        print("   3. Connect slider/controls to overlay updates")
        print("="*70)

if __name__ == "__main__":
    try:
        generator = RainfallIDW_MultiMode()
        generator.generate_all_modes()
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()
