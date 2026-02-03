import React, { useState } from 'react';
import {
  LayoutDashboard,
  Map,
  Leaf,
  DollarSign,
  Settings,
  Satellite,
  Droplets,
  TrendingUp,
  TrendingDown,
  Shield,
  Sparkles,
  Bell,
  ChevronRight,
  Zap,
  Cloud,
  Sun,
  ThermometerSun,
  Activity,
  X,
  CheckCircle2,
  AlertTriangle,
  Wheat,
  Timer,
  BarChart3,
  Radio
} from 'lucide-react';

const AIFarmhandDashboard = () => {
  const [selectedField, setSelectedField] = useState(null);
  const [activeNav, setActiveNav] = useState('overview');

  // Field data for the satellite twin grid
  const fieldData = {
    A1: { crop: 'Canola', ndvi: 0.82, moisture: 65, status: 'healthy', alert: null },
    A2: { crop: 'Wheat', ndvi: 0.75, moisture: 58, status: 'healthy', alert: null },
    A3: { crop: 'Barley', ndvi: 0.68, moisture: 42, status: 'moderate', alert: 'Water stress detected' },
    A4: { crop: 'Wheat', ndvi: 0.45, moisture: 35, status: 'warning', alert: 'Nitrogen low. Water stress detected.' },
    B1: { crop: 'Wheat', ndvi: 0.88, moisture: 72, status: 'excellent', alert: null },
    B2: { crop: 'Canola', ndvi: 0.79, moisture: 61, status: 'healthy', alert: null },
    B3: { crop: 'Wheat', ndvi: 0.52, moisture: 38, status: 'warning', alert: 'Pest activity suspected' },
    B4: { crop: 'Barley', ndvi: 0.71, moisture: 55, status: 'healthy', alert: null },
    C1: { crop: 'Fallow', ndvi: 0.25, moisture: 48, status: 'fallow', alert: null },
    C2: { crop: 'Wheat', ndvi: 0.85, moisture: 68, status: 'excellent', alert: null },
    C3: { crop: 'Canola', ndvi: 0.77, moisture: 59, status: 'healthy', alert: null },
    C4: { crop: 'Wheat', ndvi: 0.69, moisture: 51, status: 'moderate', alert: 'Monitor nitrogen levels' },
  };

  // AI Insights feed data
  const aiInsights = [
    {
      id: 1,
      type: 'action',
      priority: 'high',
      time: '2 min ago',
      icon: Droplets,
      title: 'Irrigation Recommendation',
      message: 'Satellite pass at 10:00 AM confirmed rain is unlikely. I recommend activating irrigation on Sector 4.',
      action: 'Activate Irrigation',
      savings: '+$1,200 yield protection'
    },
    {
      id: 2,
      type: 'market',
      priority: 'medium',
      time: '15 min ago',
      icon: TrendingUp,
      title: 'Market Alert',
      message: 'Wheat prices up 2%. Projected Yield value increased by $4,500.',
      metric: '+$4,500 AUD'
    },
    {
      id: 3,
      type: 'satellite',
      priority: 'info',
      time: '1 hour ago',
      icon: Satellite,
      title: 'Satellite Data Updated',
      message: 'New imagery received from Sentinel-2. NDVI analysis complete for all 12 paddocks.',
      status: 'Complete'
    },
    {
      id: 4,
      type: 'alert',
      priority: 'high',
      time: '3 hours ago',
      icon: AlertTriangle,
      title: 'Crop Health Alert',
      message: 'Field B3 showing early signs of aphid infestation. Recommend drone inspection within 48 hours.',
      action: 'Schedule Inspection'
    },
    {
      id: 5,
      type: 'forecast',
      priority: 'low',
      time: '6 hours ago',
      icon: Cloud,
      title: 'Weather Forecast',
      message: '72-hour outlook: Clear skies, temps 28-34°C. Optimal conditions for harvest prep in Sector 1.',
      status: 'Favorable'
    }
  ];

  // Navigation items
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'fieldmap', label: 'Field Map', icon: Map },
    { id: 'crophealth', label: 'Crop Health', icon: Leaf },
    { id: 'financials', label: 'Financials', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Get color based on NDVI value
  const getNDVIColor = (ndvi) => {
    if (ndvi >= 0.8) return 'bg-emerald-500';
    if (ndvi >= 0.7) return 'bg-green-500';
    if (ndvi >= 0.6) return 'bg-lime-500';
    if (ndvi >= 0.5) return 'bg-yellow-500';
    if (ndvi >= 0.3) return 'bg-orange-500';
    return 'bg-stone-600';
  };

  // Get border color based on status
  const getStatusBorder = (status) => {
    if (status === 'excellent') return 'ring-2 ring-emerald-400';
    if (status === 'warning') return 'ring-2 ring-amber-400 animate-pulse';
    return '';
  };

  // Field popup component
  const FieldPopup = ({ fieldId, data, onClose }) => (
    <div className="absolute z-50 bg-slate-800 border border-slate-600 rounded-xl p-4 shadow-2xl min-w-72 transform -translate-x-1/2 -translate-y-full -mt-2">
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
        <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-slate-600"></div>
      </div>

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${getNDVIColor(data.ndvi)}`}></div>
          <h3 className="text-white font-semibold text-lg">Field {fieldId}</h3>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Wheat className="w-4 h-4 text-amber-400" />
        <span className="text-slate-300">{data.crop}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-slate-700/50 rounded-lg p-2">
          <div className="text-xs text-slate-400 mb-1">NDVI Index</div>
          <div className="text-lg font-bold text-cyan-400">{data.ndvi.toFixed(2)}</div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-2">
          <div className="text-xs text-slate-400 mb-1">Soil Moisture</div>
          <div className="text-lg font-bold text-blue-400">{data.moisture}%</div>
        </div>
      </div>

      {data.alert && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <span className="text-amber-200 text-sm">{data.alert}</span>
        </div>
      )}

      {!data.alert && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
          <span className="text-emerald-200 text-sm">All metrics within optimal range</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        {/* Branding */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Satellite className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">The AI Farmhand</h1>
              <p className="text-xs text-slate-400">Space Cadets</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveNav(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      activeNav === item.id
                        ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                    {activeNav === item.id && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Tier Indicator */}
        <div className="p-4 border-t border-slate-800">
          <div className="bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-violet-400" />
              <span className="text-xs text-violet-300 font-medium uppercase tracking-wide">Current Plan</span>
            </div>
            <div className="text-lg font-bold text-white mb-1">Command</div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Tier 3</span>
              <span className="bg-violet-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">Premium</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-800 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Farm Overview</h2>
              <p className="text-slate-400 text-sm">Gundagai Station • 2,400 hectares • NSW, Australia</p>
            </div>
            <div className="flex items-center gap-4">
              {/* Live Indicator */}
              <div className="flex items-center gap-2 bg-slate-800 rounded-full px-4 py-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-300">Live Data</span>
              </div>
              {/* Weather Widget */}
              <div className="flex items-center gap-3 bg-slate-800 rounded-xl px-4 py-2">
                <Sun className="w-5 h-5 text-amber-400" />
                <div>
                  <div className="text-sm font-medium text-white">32°C</div>
                  <div className="text-xs text-slate-400">Clear</div>
                </div>
              </div>
              {/* Notifications */}
              <button className="relative p-2 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
                <Bell className="w-5 h-5 text-slate-300" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full text-xs flex items-center justify-center">3</span>
              </button>
            </div>
          </div>
        </header>

        {/* Top Metrics Bar */}
        <div className="bg-slate-900/50 border-b border-slate-800 px-6 py-4">
          <div className="grid grid-cols-4 gap-4">
            {/* Est. Yield */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-slate-400 text-sm font-medium">Est. Yield</span>
                </div>
                <div className="flex items-center gap-1 bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-lg text-xs font-medium">
                  <TrendingUp className="w-3 h-3" />
                  +12%
                </div>
              </div>
              <div className="text-3xl font-bold text-white">1,240 <span className="text-lg text-slate-400">Tons</span></div>
              <div className="text-xs text-slate-500 mt-1">vs. regional average</div>
            </div>

            {/* Water Saved */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-slate-400 text-sm font-medium">Water Saved</span>
                </div>
                <span className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded-lg text-xs font-medium">High Efficiency</span>
              </div>
              <div className="text-3xl font-bold text-white">4.2 <span className="text-lg text-slate-400">ML</span></div>
              <div className="text-xs text-slate-500 mt-1">This growing season</div>
            </div>

            {/* Risk Score */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-slate-400 text-sm font-medium">Risk Score</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-3xl font-bold text-emerald-400">Low</div>
                <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-lg text-sm font-medium">Resilient</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">Farm stability index</div>
            </div>

            {/* Projected Revenue */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="text-slate-400 text-sm font-medium">Projected Revenue</span>
                </div>
                <div className="flex items-center gap-1 bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-lg text-xs font-medium">
                  <TrendingUp className="w-3 h-3" />
                  +8%
                </div>
              </div>
              <div className="text-3xl font-bold text-white">$842K <span className="text-lg text-slate-400">AUD</span></div>
              <div className="text-xs text-slate-500 mt-1">Based on current futures</div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 flex overflow-hidden">
          {/* Satellite Twin - Center Stage */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 h-full flex flex-col">
              {/* Map Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                    <Satellite className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Satellite Twin</h3>
                    <p className="text-xs text-slate-400">Last updated: 10:00 AM AEST • Sentinel-2</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {/* Layer toggles */}
                  <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1">
                    <button className="flex items-center gap-2 px-3 py-2 bg-cyan-500/20 text-cyan-400 rounded-md text-sm font-medium">
                      <Activity className="w-4 h-4" />
                      NDVI
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 text-slate-400 hover:text-white rounded-md text-sm font-medium transition-colors">
                      <Droplets className="w-4 h-4" />
                      Moisture
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 text-slate-400 hover:text-white rounded-md text-sm font-medium transition-colors">
                      <ThermometerSun className="w-4 h-4" />
                      Thermal
                    </button>
                  </div>
                </div>
              </div>

              {/* Map Grid */}
              <div className="flex-1 p-6 relative">
                {/* Legend */}
                <div className="absolute top-4 left-4 bg-slate-800/90 backdrop-blur-sm rounded-xl p-4 border border-slate-700 z-10">
                  <div className="text-xs text-slate-400 font-medium mb-3 uppercase tracking-wide">NDVI Scale</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-emerald-500"></div>
                      <span className="text-xs text-slate-300">Excellent (0.8+)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-green-500"></div>
                      <span className="text-xs text-slate-300">Healthy (0.7-0.8)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-lime-500"></div>
                      <span className="text-xs text-slate-300">Moderate (0.6-0.7)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-yellow-500"></div>
                      <span className="text-xs text-slate-300">Stressed (0.5-0.6)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-orange-500"></div>
                      <span className="text-xs text-slate-300">Warning (&lt;0.5)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-stone-600"></div>
                      <span className="text-xs text-slate-300">Fallow</span>
                    </div>
                  </div>
                </div>

                {/* Farm Grid */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="grid grid-cols-4 gap-3 w-full max-w-2xl">
                    {Object.entries(fieldData).map(([fieldId, data]) => (
                      <div key={fieldId} className="relative">
                        <button
                          onClick={() => setSelectedField(selectedField === fieldId ? null : fieldId)}
                          className={`
                            w-full aspect-square rounded-xl transition-all duration-300
                            ${getNDVIColor(data.ndvi)}
                            ${getStatusBorder(data.status)}
                            hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20
                            flex flex-col items-center justify-center gap-1
                            relative overflow-hidden
                          `}
                        >
                          {/* Field pattern overlay */}
                          <div className="absolute inset-0 opacity-20">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                              <pattern id={`pattern-${fieldId}`} patternUnits="userSpaceOnUse" width="10" height="10">
                                <line x1="0" y1="10" x2="10" y2="0" stroke="currentColor" strokeWidth="0.5" />
                              </pattern>
                              <rect width="100" height="100" fill={`url(#pattern-${fieldId})`} />
                            </svg>
                          </div>

                          <span className="text-white font-bold text-lg z-10 drop-shadow-md">{fieldId}</span>
                          <span className="text-white/80 text-xs z-10 drop-shadow-md">{data.ndvi.toFixed(2)}</span>

                          {/* Alert indicator */}
                          {data.alert && (
                            <div className="absolute top-2 right-2 w-3 h-3 bg-amber-400 rounded-full animate-pulse shadow-lg shadow-amber-400/50"></div>
                          )}
                        </button>

                        {/* Field Popup */}
                        {selectedField === fieldId && (
                          <div className="absolute z-50 left-1/2 bottom-full mb-2">
                            <FieldPopup
                              fieldId={fieldId}
                              data={data}
                              onClose={() => setSelectedField(null)}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats Overlay */}
                <div className="absolute bottom-4 right-4 bg-slate-800/90 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Total Area</div>
                      <div className="text-lg font-bold text-white">2,400 ha</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Active Fields</div>
                      <div className="text-lg font-bold text-white">11/12</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Avg NDVI</div>
                      <div className="text-lg font-bold text-emerald-400">0.68</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Alerts</div>
                      <div className="text-lg font-bold text-amber-400">3</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Agentic AI Feed */}
          <div className="w-96 bg-slate-900 border-l border-slate-800 flex flex-col">
            {/* Feed Header */}
            <div className="px-6 py-4 border-b border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Farmhand Insights</h3>
                    <div className="flex items-center gap-2">
                      <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                      <span className="text-xs text-slate-400">AI Agent Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feed Items */}
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {aiInsights.map((insight) => {
                const Icon = insight.icon;
                const priorityColors = {
                  high: 'border-l-rose-500',
                  medium: 'border-l-amber-500',
                  info: 'border-l-cyan-500',
                  low: 'border-l-slate-500'
                };

                return (
                  <div
                    key={insight.id}
                    className={`bg-slate-800/50 rounded-xl p-4 border border-slate-700 border-l-4 ${priorityColors[insight.priority]} hover:bg-slate-800 transition-colors`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        insight.type === 'action' ? 'bg-rose-500/20' :
                        insight.type === 'market' ? 'bg-emerald-500/20' :
                        insight.type === 'satellite' ? 'bg-cyan-500/20' :
                        insight.type === 'alert' ? 'bg-amber-500/20' :
                        'bg-slate-700'
                      }`}>
                        <Icon className={`w-5 h-5 ${
                          insight.type === 'action' ? 'text-rose-400' :
                          insight.type === 'market' ? 'text-emerald-400' :
                          insight.type === 'satellite' ? 'text-cyan-400' :
                          insight.type === 'alert' ? 'text-amber-400' :
                          'text-slate-400'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-sm font-semibold text-white truncate">{insight.title}</h4>
                          <span className="text-xs text-slate-500 flex-shrink-0">{insight.time}</span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed mb-3">{insight.message}</p>

                        {/* Action Button */}
                        {insight.action && (
                          <div className="flex items-center gap-2">
                            <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2">
                              <Zap className="w-4 h-4" />
                              {insight.action}
                            </button>
                            {insight.savings && (
                              <span className="text-xs text-emerald-400">{insight.savings}</span>
                            )}
                          </div>
                        )}

                        {/* Metric Display */}
                        {insight.metric && (
                          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-semibold">{insight.metric}</span>
                          </div>
                        )}

                        {/* Status Display */}
                        {insight.status && !insight.action && (
                          <div className="inline-flex items-center gap-2 bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm">{insight.status}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* AI Input Footer */}
            <div className="p-4 border-t border-slate-800">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask Farmhand anything..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pr-12 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center hover:from-emerald-400 hover:to-cyan-400 transition-all">
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2 text-center">Powered by Agentic AI • Command Tier</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIFarmhandDashboard;
