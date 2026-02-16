import { useState } from 'react';
import { FileText, MapPin, TrendingDown, Award, Users, Calendar } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

interface CaseStudy {
  id: string;
  title: string;
  location: string;
  country: string;
  year: string;
  category: string;
  waterSavings: number;
  impact: string;
  farmSize: string;
  techniques: string[];
  summary: string;
  results: {
    metric: string;
    before: number;
    after: number;
    improvement: string;
  }[];
  timelineData?: { month: string; consumption: number }[];
}

export function CaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Studies' },
    { id: 'agriculture', name: 'Agriculture' },
    { id: 'municipal', name: 'Municipal' },
    { id: 'industrial', name: 'Industrial' },
    { id: 'household', name: 'Household' },
  ];

  const caseStudies: CaseStudy[] = [
    {
      id: '1',
      title: 'Drip Irrigation Transformation in Southern Spain',
      location: 'Almería',
      country: 'Spain',
      year: '2023-2026',
      category: 'agriculture',
      waterSavings: 58,
      impact: '2.9 million liters saved annually',
      farmSize: '50 hectares',
      techniques: ['Drip Irrigation', 'Soil Moisture Sensors', 'Weather-Based Scheduling'],
      summary: 'A 50-hectare farm in one of Europe\'s driest regions successfully transitioned from flood irrigation to precision drip irrigation, achieving remarkable water savings while increasing crop yields.',
      results: [
        { metric: 'Water Consumption', before: 8500, after: 3570, improvement: '-58%' },
        { metric: 'Crop Yield (tons/ha)', before: 12.3, after: 13.8, improvement: '+12%' },
        { metric: 'Water Cost (€/year)', before: 45000, after: 18900, improvement: '-58%' },
        { metric: 'Energy Use (kWh)', before: 15600, after: 9800, improvement: '-37%' },
      ],
      timelineData: [
        { month: 'Month 1', consumption: 8500 },
        { month: 'Month 3', consumption: 7200 },
        { month: 'Month 6', consumption: 5800 },
        { month: 'Month 12', consumption: 4200 },
        { month: 'Month 18', consumption: 3900 },
        { month: 'Month 24', consumption: 3650 },
        { month: 'Month 30', consumption: 3570 },
      ],
    },
    {
      id: '2',
      title: 'Smart City Water Management in Singapore',
      location: 'Singapore',
      country: 'Singapore',
      year: '2022-2026',
      category: 'municipal',
      waterSavings: 35,
      impact: '150 million liters saved daily',
      farmSize: 'City-wide',
      techniques: ['AI-Powered Analytics', 'Smart Meters', 'Leak Detection', 'Demand Forecasting'],
      summary: 'Singapore implemented a comprehensive smart water management system using AI and IoT sensors across the city, dramatically reducing water loss and optimizing distribution.',
      results: [
        { metric: 'Non-Revenue Water Loss', before: 15, after: 5, improvement: '-67%' },
        { metric: 'Water Consumption (L/person/day)', before: 143, after: 130, improvement: '-9%' },
        { metric: 'Leak Detection Time (hours)', before: 48, after: 4, improvement: '-92%' },
        { metric: 'System Efficiency (%)', before: 85, after: 95, improvement: '+12%' },
      ],
    },
    {
      id: '3',
      title: 'Precision Agriculture in California Vineyards',
      location: 'Napa Valley',
      country: 'USA',
      year: '2024-2026',
      category: 'agriculture',
      waterSavings: 42,
      impact: '1.8 million liters saved per growing season',
      farmSize: '25 hectares',
      techniques: ['Deficit Irrigation', 'Remote Sensing', 'Variable Rate Irrigation', 'Soil Mapping'],
      summary: 'A premium vineyard adopted precision agriculture technologies, using satellite imagery and soil sensors to apply water only where and when needed, maintaining grape quality while reducing water use.',
      results: [
        { metric: 'Water Use (L/hectare)', before: 4800, after: 2784, improvement: '-42%' },
        { metric: 'Grape Quality Score', before: 88, after: 92, improvement: '+5%' },
        { metric: 'Irrigation Labor (hours)', before: 320, after: 140, improvement: '-56%' },
        { metric: 'Fertilizer Efficiency', before: 68, after: 87, improvement: '+28%' },
      ],
      timelineData: [
        { month: 'Month 1', consumption: 4800 },
        { month: 'Month 4', consumption: 4200 },
        { month: 'Month 8', consumption: 3600 },
        { month: 'Month 12', consumption: 3200 },
        { month: 'Month 16', consumption: 2950 },
        { month: 'Month 20', consumption: 2850 },
        { month: 'Month 24', consumption: 2784 },
      ],
    },
    {
      id: '4',
      title: 'Community Rainwater Harvesting in Kenya',
      location: 'Makueni County',
      country: 'Kenya',
      year: '2023-2025',
      category: 'agriculture',
      waterSavings: 65,
      impact: '500,000 liters stored annually per household',
      farmSize: '120 households, 3-5 hectares each',
      techniques: ['Rainwater Harvesting', 'Storage Tanks', 'Drip Irrigation', 'Community Training'],
      summary: 'A rural community project installed rainwater harvesting systems for 120 farming households, providing supplementary irrigation water and reducing dependence on unreliable wells.',
      results: [
        { metric: 'Water Security (months)', before: 4, after: 10, improvement: '+150%' },
        { metric: 'Groundwater Dependency', before: 90, after: 35, improvement: '-61%' },
        { metric: 'Crop Diversity (varieties)', before: 3, after: 8, improvement: '+167%' },
        { metric: 'Household Income (USD)', before: 1200, after: 2400, improvement: '+100%' },
      ],
    },
    {
      id: '5',
      title: 'Industrial Water Recycling in Manufacturing',
      location: 'Mumbai',
      country: 'India',
      year: '2023-2026',
      category: 'industrial',
      waterSavings: 72,
      impact: '12 million liters recycled monthly',
      farmSize: '15,000 m² facility',
      techniques: ['Closed-Loop Systems', 'Water Treatment', 'Process Optimization', 'Real-Time Monitoring'],
      summary: 'A textile manufacturing plant implemented a comprehensive water recycling system, treating and reusing wastewater for cooling and non-critical processes.',
      results: [
        { metric: 'Freshwater Intake (L/day)', before: 550000, after: 154000, improvement: '-72%' },
        { metric: 'Wastewater Discharge', before: 520000, after: 120000, improvement: '-77%' },
        { metric: 'Water Cost (₹/month)', before: 450000, after: 180000, improvement: '-60%' },
        { metric: 'Environmental Compliance', before: 78, after: 98, improvement: '+26%' },
      ],
    },
    {
      id: '6',
      title: 'Smart Home Water Conservation Program',
      location: 'Melbourne',
      country: 'Australia',
      year: '2024-2026',
      category: 'household',
      waterSavings: 38,
      impact: '850 households, 45,000 liters saved per household annually',
      farmSize: 'Residential district',
      techniques: ['Low-Flow Fixtures', 'Greywater Recycling', 'Smart Meters', 'Behavioral Programs'],
      summary: 'A municipality-led program helped 850 households install water-efficient fixtures and greywater systems, combined with smart meters for real-time consumption tracking.',
      results: [
        { metric: 'Water Use (L/person/day)', before: 175, after: 108, improvement: '-38%' },
        { metric: 'Outdoor Water Use', before: 140, after: 65, improvement: '-54%' },
        { metric: 'Water Bills (AUD/quarter)', before: 280, after: 175, improvement: '-38%' },
        { metric: 'Participant Satisfaction', before: 0, after: 92, improvement: '92%' },
      ],
    },
  ];

  const filteredStudies = selectedCategory === 'all'
    ? caseStudies
    : caseStudies.filter(study => study.category === selectedCategory);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4"
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">Case Studies</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Real-World Success Stories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from proven water conservation projects around the globe. See the techniques,
            results, and impact of successful implementations.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Case Studies */}
        <div className="space-y-8">
          {filteredStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{study.location}, {study.country}</span>
                        <span className="text-sm opacity-75">• {study.year}</span>
                      </div>
                      <h2 className="text-2xl font-bold mb-2">{study.title}</h2>
                      <div className="flex flex-wrap gap-2">
                        {study.techniques.map((technique) => (
                          <Badge key={technique} className="bg-white/20 text-white border-white/30">
                            {technique}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold">{study.waterSavings}%</div>
                      <div className="text-sm opacity-90">Water Savings</div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Summary */}
                  <div className="mb-6">
                    <p className="text-gray-700 text-lg leading-relaxed">{study.summary}</p>
                  </div>

                  {/* Key Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                      <TrendingDown className="w-8 h-8 text-blue-600" />
                      <div>
                        <div className="text-sm text-gray-600">Impact</div>
                        <div className="font-semibold text-gray-900">{study.impact}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                      <Award className="w-8 h-8 text-green-600" />
                      <div>
                        <div className="text-sm text-gray-600">Scale</div>
                        <div className="font-semibold text-gray-900">{study.farmSize}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
                      <Calendar className="w-8 h-8 text-purple-600" />
                      <div>
                        <div className="text-sm text-gray-600">Duration</div>
                        <div className="font-semibold text-gray-900">{study.year}</div>
                      </div>
                    </div>
                  </div>

                  {/* Results Table */}
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-4">Key Results</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="px-4 py-3 text-left font-semibold text-gray-900">Metric</th>
                            <th className="px-4 py-3 text-right font-semibold text-gray-900">Before</th>
                            <th className="px-4 py-3 text-right font-semibold text-gray-900">After</th>
                            <th className="px-4 py-3 text-right font-semibold text-gray-900">Change</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {study.results.map((result, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-gray-900">{result.metric}</td>
                              <td className="px-4 py-3 text-right text-gray-700">{result.before.toLocaleString()}</td>
                              <td className="px-4 py-3 text-right text-gray-700">{result.after.toLocaleString()}</td>
                              <td className="px-4 py-3 text-right">
                                <span className={`font-semibold ${
                                  result.improvement.startsWith('+') ? 'text-green-600' : 'text-blue-600'
                                }`}>
                                  {result.improvement}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Timeline Chart */}
                  {study.timelineData && (
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Water Consumption Timeline</h3>
                      <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={study.timelineData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis label={{ value: 'Consumption (L/ha)', angle: -90, position: 'insideLeft' }} />
                          <Tooltip />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey="consumption" 
                            stroke="#3b82f6" 
                            strokeWidth={2}
                            name="Water Consumption"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
