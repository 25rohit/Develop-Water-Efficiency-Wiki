import { useState } from 'react';
import { Brain, Zap, TrendingUp, Database, Cloud, Cpu, BarChart3, Target } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

export function AIInsights() {
  const [selectedModel, setSelectedModel] = useState('prediction');

  // Prediction Model Data
  const predictionData = [
    { day: 'Mon', actual: 4200, predicted: 4150, optimal: 3200 },
    { day: 'Tue', actual: 4500, predicted: 4480, optimal: 3400 },
    { day: 'Wed', actual: 4100, predicted: 4200, optimal: 3100 },
    { day: 'Thu', actual: 4800, predicted: 4750, optimal: 3600 },
    { day: 'Fri', actual: 4300, predicted: 4350, optimal: 3300 },
    { day: 'Sat', actual: 3900, predicted: 3950, optimal: 2950 },
    { day: 'Sun', actual: 4600, predicted: 4550, optimal: 3500 },
  ];

  // Anomaly Detection Data
  const anomalyData = [
    { time: '00:00', consumption: 2200, threshold: 3000, anomaly: false },
    { time: '04:00', consumption: 1800, threshold: 3000, anomaly: false },
    { time: '08:00', consumption: 4500, threshold: 3000, anomaly: true },
    { time: '12:00', consumption: 3800, threshold: 3000, anomaly: true },
    { time: '16:00', consumption: 2900, threshold: 3000, anomaly: false },
    { time: '20:00', consumption: 5200, threshold: 3000, anomaly: true },
  ];

  // Pattern Recognition Data
  const patternData = [
    { month: 'Jan', residential: 850, agricultural: 4500, industrial: 2200 },
    { month: 'Feb', residential: 820, agricultural: 4200, industrial: 2100 },
    { month: 'Mar', residential: 890, agricultural: 5100, industrial: 2400 },
    { month: 'Apr', residential: 920, agricultural: 5800, industrial: 2500 },
    { month: 'May', residential: 1050, agricultural: 6500, industrial: 2700 },
    { month: 'Jun', residential: 1180, agricultural: 7200, industrial: 2900 },
  ];

  // Optimization Suggestions
  const optimizationScores = [
    { factor: 'Irrigation Timing', score: 87, impact: 'High' },
    { factor: 'Soil Moisture', score: 92, impact: 'Critical' },
    { factor: 'Weather Integration', score: 78, impact: 'High' },
    { factor: 'Crop Stage', score: 94, impact: 'Critical' },
    { factor: 'System Efficiency', score: 71, impact: 'Medium' },
  ];

  // ML Model Performance
  const modelMetrics = [
    { name: 'Accuracy', value: 94.2, target: 90 },
    { name: 'Precision', value: 91.8, target: 85 },
    { name: 'Recall', value: 93.5, target: 88 },
    { name: 'F1-Score', value: 92.6, target: 87 },
  ];

  // Dataset Statistics
  const datasetStats = [
    { name: 'Training Samples', value: '2.4M', icon: Database },
    { name: 'Features', value: '47', icon: BarChart3 },
    { name: 'Accuracy', value: '94.2%', icon: Target },
    { name: 'Update Frequency', value: 'Real-time', icon: Zap },
  ];

  // AI Models
  const aiModels = [
    {
      id: 'prediction',
      name: 'Water Demand Prediction',
      description: 'LSTM neural network predicting water consumption based on historical data, weather patterns, and crop growth stages',
      accuracy: 94.2,
      algorithm: 'Long Short-Term Memory (LSTM)',
      features: ['Historical consumption', 'Weather forecasts', 'Crop type', 'Soil moisture', 'Growth stage'],
    },
    {
      id: 'anomaly',
      name: 'Anomaly Detection',
      description: 'Isolation Forest algorithm identifying unusual water usage patterns that may indicate leaks or system failures',
      accuracy: 91.8,
      algorithm: 'Isolation Forest',
      features: ['Real-time consumption', 'Flow rates', 'Pressure data', 'Time patterns', 'Historical baselines'],
    },
    {
      id: 'optimization',
      name: 'Irrigation Optimization',
      description: 'Reinforcement learning model that learns optimal irrigation schedules to minimize water use while maximizing crop health',
      accuracy: 88.5,
      algorithm: 'Deep Q-Network (DQN)',
      features: ['Soil parameters', 'Plant water stress', 'Evapotranspiration', 'Root depth', 'Nutrient levels'],
    },
    {
      id: 'classification',
      name: 'Crop Water Requirement Classification',
      description: 'Random Forest classifier categorizing water needs based on crop type, growth stage, and environmental conditions',
      accuracy: 96.1,
      algorithm: 'Random Forest',
      features: ['Crop species', 'Growth stage', 'Temperature', 'Humidity', 'Solar radiation'],
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-4"
          >
            <Brain className="w-4 h-4" />
            <span className="text-sm font-medium">AI & Machine Learning</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            AI-Powered Water Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leverage machine learning algorithms and predictive analytics to optimize water usage,
            detect anomalies, and make data-driven conservation decisions.
          </p>
        </div>

        {/* Dataset Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {datasetStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center bg-gradient-to-br from-purple-50 to-blue-50">
                  <Icon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.name}</div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* AI Models Overview */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Machine Learning Models</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiModels.map((model, index) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-3 rounded-lg">
                        <Cpu className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{model.name}</h3>
                        <Badge className="mt-1 bg-green-100 text-green-700">
                          {model.accuracy}% Accuracy
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{model.description}</p>

                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-1">Algorithm</div>
                    <Badge variant="outline">{model.algorithm}</Badge>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-gray-700 mb-2">Key Features</div>
                    <div className="flex flex-wrap gap-2">
                      {model.features.map((feature) => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Analytics */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Live Analytics Dashboard</h2>

          <Tabs defaultValue="prediction" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-3">
              <TabsTrigger value="prediction">Demand Prediction</TabsTrigger>
              <TabsTrigger value="anomaly">Anomaly Detection</TabsTrigger>
              <TabsTrigger value="patterns">Pattern Analysis</TabsTrigger>
            </TabsList>

            {/* Demand Prediction */}
            <TabsContent value="prediction" className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      7-Day Water Demand Forecast
                    </h3>
                    <p className="text-gray-600">
                      LSTM model predicting consumption with 94.2% accuracy
                    </p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>

                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={predictionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis label={{ value: 'Liters', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="actual"
                      stroke="#ef4444"
                      strokeWidth={2}
                      name="Actual Consumption"
                    />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="AI Prediction"
                    />
                    <Line
                      type="monotone"
                      dataKey="optimal"
                      stroke="#22c55e"
                      strokeWidth={2}
                      name="Optimal Target"
                    />
                  </LineChart>
                </ResponsiveContainer>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Average Prediction Error</div>
                    <div className="text-2xl font-bold text-blue-600">±2.8%</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Potential Savings</div>
                    <div className="text-2xl font-bold text-green-600">28%</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Model Confidence</div>
                    <div className="text-2xl font-bold text-purple-600">94.2%</div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Anomaly Detection */}
            <TabsContent value="anomaly" className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Real-Time Anomaly Detection
                    </h3>
                    <p className="text-gray-600">
                      Isolation Forest identifying unusual consumption patterns
                    </p>
                  </div>
                  <Badge className="bg-red-100 text-red-700">
                    3 Anomalies Detected
                  </Badge>
                </div>

                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={anomalyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis label={{ value: 'Consumption (L)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="consumption"
                      stroke="#3b82f6"
                      fill="#93c5fd"
                      name="Water Consumption"
                    />
                    <Line
                      type="monotone"
                      dataKey="threshold"
                      stroke="#ef4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Threshold"
                    />
                  </AreaChart>
                </ResponsiveContainer>

                <div className="mt-6 space-y-3">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-red-600" />
                        <div>
                          <div className="font-semibold text-gray-900">High Usage Alert - 08:00</div>
                          <div className="text-sm text-gray-600">
                            50% above normal consumption - possible leak detected
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Investigate</Button>
                    </div>
                  </div>
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-yellow-600" />
                        <div>
                          <div className="font-semibold text-gray-900">Unusual Pattern - 20:00</div>
                          <div className="text-sm text-gray-600">
                            73% above threshold - check irrigation schedule
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Review</Button>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Pattern Analysis */}
            <TabsContent value="patterns" className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Consumption Pattern Recognition
                    </h3>
                    <p className="text-gray-600">
                      Identifying seasonal and sectoral trends across user segments
                    </p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={patternData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis label={{ value: 'Consumption (L)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="residential" fill="#3b82f6" name="Residential" />
                    <Bar dataKey="agricultural" fill="#22c55e" name="Agricultural" />
                    <Bar dataKey="industrial" fill="#f59e0b" name="Industrial" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Residential Trend</div>
                    <div className="text-xl font-bold text-blue-600">↑ 23% (Summer)</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Agricultural Trend</div>
                    <div className="text-xl font-bold text-green-600">↑ 60% (Growing)</div>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Industrial Trend</div>
                    <div className="text-xl font-bold text-amber-600">↑ 32% (Q2)</div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Model Performance */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Model Performance Metrics</h2>
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {modelMetrics.map((metric, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">{metric.name}</span>
                    <span className="text-sm font-bold text-blue-600">{metric.value}%</span>
                  </div>
                  <Progress value={metric.value} className="h-3" />
                  <div className="text-xs text-gray-500 mt-1">Target: {metric.target}%</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Optimization Recommendations */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">AI Optimization Recommendations</h2>
          <Card className="p-6">
            <div className="space-y-4">
              {optimizationScores.map((item, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.impact === 'Critical' ? 'bg-red-100 text-red-700' :
                        item.impact === 'High' ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {item.impact} Impact
                      </div>
                      <h4 className="font-semibold text-gray-900">{item.factor}</h4>
                    </div>
                    <span className="text-lg font-bold text-blue-600">{item.score}/100</span>
                  </div>
                  <Progress value={item.score} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
