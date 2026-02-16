import { useState } from 'react';
import { Calculator, Droplet, TrendingDown, Lightbulb, Save } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Slider } from './ui/slider';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function WaterCalculator() {
  // Agricultural Calculator State
  const [cropArea, setCropArea] = useState(10);
  const [cropType, setCropType] = useState('corn');
  const [irrigationType, setIrrigationType] = useState('flood');
  
  // Household Calculator State
  const [showerTime, setShowerTime] = useState(10);
  const [toiletFlushes, setToiletFlushes] = useState(5);
  const [dishwasherUses, setDishwasherUses] = useState(1);
  const [laundryLoads, setLaundryLoads] = useState(2);

  // Crop water requirements (liters per hectare per day)
  const cropWaterRequirements: Record<string, number> = {
    corn: 5000,
    wheat: 4000,
    rice: 7000,
    cotton: 6000,
    vegetables: 4500,
  };

  // Irrigation efficiency
  const irrigationEfficiency: Record<string, number> = {
    flood: 0.50,
    sprinkler: 0.70,
    drip: 0.90,
    subsurface: 0.95,
  };

  // Agricultural Calculations
  const dailyWaterNeed = cropArea * cropWaterRequirements[cropType];
  const currentEfficiency = irrigationEfficiency[irrigationType];
  const actualWaterUsed = dailyWaterNeed / currentEfficiency;
  const optimizedWaterUsed = dailyWaterNeed / 0.90; // Drip irrigation standard
  const waterSavings = actualWaterUsed - optimizedWaterUsed;
  const savingsPercentage = ((waterSavings / actualWaterUsed) * 100).toFixed(1);

  // Household Calculations
  const showerWater = showerTime * 9.5 * 7; // liters per week
  const toiletWater = toiletFlushes * 13 * 7; // liters per week
  const dishwasherWater = dishwasherUses * 15 * 7; // liters per week
  const laundryWater = laundryLoads * 75; // liters per week
  const totalHouseholdWater = showerWater + toiletWater + dishwasherWater + laundryWater;

  // Optimized household (with efficient fixtures)
  const optimizedShower = showerTime * 5.7 * 7; // low-flow showerhead
  const optimizedToilet = toiletFlushes * 4.8 * 7; // low-flow toilet
  const optimizedDishwasher = dishwasherUses * 11 * 7; // efficient model
  const optimizedLaundry = laundryLoads * 45; // efficient washer
  const totalOptimized = optimizedShower + optimizedToilet + optimizedDishwasher + optimizedLaundry;
  const householdSavings = totalHouseholdWater - totalOptimized;
  const householdSavingsPercentage = ((householdSavings / totalHouseholdWater) * 100).toFixed(1);

  const agricultureData = [
    { name: 'Current Usage', value: Math.round(actualWaterUsed), fill: '#ef4444' },
    { name: 'Optimized Usage', value: Math.round(optimizedWaterUsed), fill: '#22c55e' },
  ];

  const householdBreakdown = [
    { name: 'Shower', current: Math.round(showerWater), optimized: Math.round(optimizedShower) },
    { name: 'Toilet', current: Math.round(toiletWater), optimized: Math.round(optimizedToilet) },
    { name: 'Dishwasher', current: Math.round(dishwasherWater), optimized: Math.round(optimizedDishwasher) },
    { name: 'Laundry', current: Math.round(laundryWater), optimized: Math.round(optimizedLaundry) },
  ];

  const pieData = [
    { name: 'Shower', value: Math.round(showerWater), color: '#3b82f6' },
    { name: 'Toilet', value: Math.round(toiletWater), color: '#8b5cf6' },
    { name: 'Dishwasher', value: Math.round(dishwasherWater), color: '#06b6d4' },
    { name: 'Laundry', value: Math.round(laundryWater), color: '#10b981' },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full mb-4"
          >
            <Calculator className="w-4 h-4" />
            <span className="text-sm font-medium">Interactive Tools</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Water Usage Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate your water consumption and discover potential savings with optimized
            techniques and efficient technologies.
          </p>
        </div>

        {/* Calculator Tabs */}
        <Tabs defaultValue="agriculture" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="agriculture">Agricultural</TabsTrigger>
            <TabsTrigger value="household">Household</TabsTrigger>
          </TabsList>

          {/* Agricultural Calculator */}
          <TabsContent value="agriculture" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Section */}
              <Card className="p-6">
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Droplet className="w-6 h-6 text-blue-600" />
                  Agricultural Parameters
                </h2>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="cropArea">Crop Area (hectares)</Label>
                    <div className="mt-2">
                      <Slider
                        id="cropArea"
                        min={1}
                        max={100}
                        step={1}
                        value={[cropArea]}
                        onValueChange={(value) => setCropArea(value[0])}
                      />
                      <div className="text-right mt-1 text-sm font-medium text-blue-600">
                        {cropArea} ha
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="cropType">Crop Type</Label>
                    <select
                      id="cropType"
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="corn">Corn</option>
                      <option value="wheat">Wheat</option>
                      <option value="rice">Rice</option>
                      <option value="cotton">Cotton</option>
                      <option value="vegetables">Vegetables</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="irrigationType">Current Irrigation Method</Label>
                    <select
                      id="irrigationType"
                      value={irrigationType}
                      onChange={(e) => setIrrigationType(e.target.value)}
                      className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="flood">Flood Irrigation (50% efficient)</option>
                      <option value="sprinkler">Sprinkler (70% efficient)</option>
                      <option value="drip">Drip Irrigation (90% efficient)</option>
                      <option value="subsurface">Subsurface Drip (95% efficient)</option>
                    </select>
                  </div>
                </div>
              </Card>

              {/* Results Section */}
              <div className="space-y-6">
                <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-700">Current Daily Water Use</h3>
                    <Droplet className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="text-3xl font-bold text-red-600">
                    {actualWaterUsed.toLocaleString()} L
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    With {(currentEfficiency * 100).toFixed(0)}% efficiency
                  </p>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-700">Optimized Water Use</h3>
                    <TrendingDown className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-green-600">
                    {optimizedWaterUsed.toLocaleString()} L
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    With drip irrigation (90% efficiency)
                  </p>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-700">Potential Daily Savings</h3>
                    <Save className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600">
                    {waterSavings.toLocaleString()} L
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {savingsPercentage}% reduction • {(waterSavings * 365 / 1000).toFixed(0)} m³/year
                  </p>
                </Card>
              </div>
            </div>

            {/* Chart */}
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-6">Water Usage Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={agricultureData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis label={{ value: 'Liters/Day', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Recommendations */}
            <Card className="p-6 bg-amber-50 border-amber-200">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Recommendations</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Install drip irrigation to reduce water usage by {savingsPercentage}%</li>
                    <li>• Implement soil moisture sensors for precise irrigation scheduling</li>
                    <li>• Consider deficit irrigation during non-critical growth stages</li>
                    <li>• Use mulching to reduce evaporation by up to 70%</li>
                    <li>• Potential annual savings: {((waterSavings * 365) / 1000).toFixed(0)} cubic meters</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Household Calculator */}
          <TabsContent value="household" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Section */}
              <Card className="p-6">
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Droplet className="w-6 h-6 text-cyan-600" />
                  Weekly Usage Patterns
                </h2>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="showerTime">Daily Shower Time (minutes)</Label>
                    <div className="mt-2">
                      <Slider
                        id="showerTime"
                        min={5}
                        max={30}
                        step={1}
                        value={[showerTime]}
                        onValueChange={(value) => setShowerTime(value[0])}
                      />
                      <div className="text-right mt-1 text-sm font-medium text-cyan-600">
                        {showerTime} min/day
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="toiletFlushes">Daily Toilet Flushes</Label>
                    <div className="mt-2">
                      <Slider
                        id="toiletFlushes"
                        min={3}
                        max={15}
                        step={1}
                        value={[toiletFlushes]}
                        onValueChange={(value) => setToiletFlushes(value[0])}
                      />
                      <div className="text-right mt-1 text-sm font-medium text-cyan-600">
                        {toiletFlushes} flushes/day
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="dishwasherUses">Daily Dishwasher Uses</Label>
                    <div className="mt-2">
                      <Slider
                        id="dishwasherUses"
                        min={0}
                        max={3}
                        step={1}
                        value={[dishwasherUses]}
                        onValueChange={(value) => setDishwasherUses(value[0])}
                      />
                      <div className="text-right mt-1 text-sm font-medium text-cyan-600">
                        {dishwasherUses} loads/day
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="laundryLoads">Weekly Laundry Loads</Label>
                    <div className="mt-2">
                      <Slider
                        id="laundryLoads"
                        min={1}
                        max={10}
                        step={1}
                        value={[laundryLoads]}
                        onValueChange={(value) => setLaundryLoads(value[0])}
                      />
                      <div className="text-right mt-1 text-sm font-medium text-cyan-600">
                        {laundryLoads} loads/week
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Results Section */}
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Weekly Water Usage</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm text-gray-600 mb-1">Current Usage</h4>
                      <div className="text-2xl font-bold text-blue-600">
                        {totalHouseholdWater.toLocaleString()} L
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-600 mb-1">Optimized Usage</h4>
                      <div className="text-2xl font-bold text-green-600">
                        {totalOptimized.toLocaleString()} L
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Weekly Savings</span>
                      <span className="text-xl font-bold text-emerald-600">
                        {householdSavings.toLocaleString()} L ({householdSavingsPercentage}%)
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Annual savings: {((householdSavings * 52) / 1000).toFixed(1)} m³
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Comparison Chart */}
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-6">Usage Breakdown: Current vs. Optimized</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={householdBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis label={{ value: 'Liters/Week', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="current" fill="#ef4444" name="Current" />
                  <Bar dataKey="optimized" fill="#22c55e" name="Optimized" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Recommendations */}
            <Card className="p-6 bg-amber-50 border-amber-200">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Recommendations for Your Home</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Install low-flow showerheads (save {Math.round(showerWater - optimizedShower)} L/week)</li>
                    <li>• Upgrade to low-flow toilets (save {Math.round(toiletWater - optimizedToilet)} L/week)</li>
                    <li>• Use an energy-efficient dishwasher (save {Math.round(dishwasherWater - optimizedDishwasher)} L/week)</li>
                    <li>• Upgrade to high-efficiency washing machine (save {Math.round(laundryWater - optimizedLaundry)} L/week)</li>
                    <li>• Total annual savings potential: {((householdSavings * 52) / 1000).toFixed(1)} cubic meters</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
