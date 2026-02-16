import { useState } from 'react';
import { Search, BookOpen, Tag, Clock, User, ChevronRight } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion } from 'motion/react';

interface Article {
  id: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  peerReviewed: boolean;
}

export function WikiKnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics', count: 12 },
    { id: 'irrigation', name: 'Irrigation Techniques', count: 4 },
    { id: 'agriculture', name: 'Agricultural Methods', count: 3 },
    { id: 'household', name: 'Household Conservation', count: 2 },
    { id: 'technology', name: 'Water Tech & IoT', count: 3 },
  ];

  const articles: Article[] = [
    {
      id: '1',
      title: 'Drip Irrigation: A Comprehensive Guide to Water-Efficient Farming',
      summary: 'Learn how drip irrigation can reduce water consumption by up to 60% while improving crop yields. This guide covers installation, maintenance, and optimization techniques.',
      category: 'irrigation',
      tags: ['Drip Irrigation', 'Precision Agriculture', 'Water Efficiency'],
      author: 'Dr. Maria Rodriguez',
      date: '2026-02-10',
      readTime: '12 min',
      peerReviewed: true,
    },
    {
      id: '2',
      title: 'Soil Moisture Monitoring with IoT Sensors',
      summary: 'Implementing smart sensors to monitor soil moisture levels in real-time, enabling data-driven irrigation decisions and reducing water waste by 35-45%.',
      category: 'technology',
      tags: ['IoT', 'Smart Agriculture', 'Sensors', 'Machine Learning'],
      author: 'Prof. James Chen',
      date: '2026-02-08',
      readTime: '15 min',
      peerReviewed: true,
    },
    {
      id: '3',
      title: 'Rainwater Harvesting Systems for Agricultural Use',
      summary: 'Design and implementation of rainwater collection systems that can provide supplementary irrigation water, reducing dependency on groundwater by 40%.',
      category: 'agriculture',
      tags: ['Rainwater Harvesting', 'Sustainable Agriculture', 'Water Storage'],
      author: 'Dr. Amara Okafor',
      date: '2026-02-05',
      readTime: '10 min',
      peerReviewed: true,
    },
    {
      id: '4',
      title: 'Mulching Techniques to Reduce Evaporation',
      summary: 'How organic and synthetic mulches can reduce soil water evaporation by 70%, maintain soil temperature, and improve overall water retention.',
      category: 'agriculture',
      tags: ['Mulching', 'Soil Management', 'Evaporation Control'],
      author: 'Sarah Williams',
      date: '2026-02-03',
      readTime: '8 min',
      peerReviewed: true,
    },
    {
      id: '5',
      title: 'Greywater Recycling for Household Gardens',
      summary: 'Safely reuse household wastewater from showers, sinks, and washing machines for garden irrigation, potentially saving 200-300 gallons per week.',
      category: 'household',
      tags: ['Greywater', 'Recycling', 'Home Gardens'],
      author: 'Michael Torres',
      date: '2026-01-30',
      readTime: '9 min',
      peerReviewed: false,
    },
    {
      id: '6',
      title: 'Deficit Irrigation Strategies for Arid Regions',
      summary: 'Optimize crop water use during critical growth stages while accepting minimal yield reductions, achieving 25-30% water savings in water-scarce areas.',
      category: 'irrigation',
      tags: ['Deficit Irrigation', 'Arid Climate', 'Crop Management'],
      author: 'Dr. Hassan Al-Rashid',
      date: '2026-01-28',
      readTime: '14 min',
      peerReviewed: true,
    },
    {
      id: '7',
      title: 'AI-Powered Irrigation Scheduling',
      summary: 'Machine learning algorithms that predict optimal irrigation timing based on weather forecasts, soil conditions, and crop requirements, reducing water use by 30%.',
      category: 'technology',
      tags: ['Artificial Intelligence', 'Irrigation', 'Predictive Analytics'],
      author: 'Dr. Lisa Park',
      date: '2026-01-25',
      readTime: '16 min',
      peerReviewed: true,
    },
    {
      id: '8',
      title: 'Low-Flow Fixtures and Appliances for Water Conservation',
      summary: 'Comprehensive guide to selecting and installing low-flow toilets, showerheads, and faucets that can reduce household water consumption by 20-50%.',
      category: 'household',
      tags: ['Low-Flow', 'Home Efficiency', 'Fixtures'],
      author: 'Emma Thompson',
      date: '2026-01-22',
      readTime: '7 min',
      peerReviewed: false,
    },
    {
      id: '9',
      title: 'Sprinkler System Optimization and Uniformity Testing',
      summary: 'Methods to evaluate and improve sprinkler distribution uniformity, ensuring even water application and eliminating over-irrigation in specific zones.',
      category: 'irrigation',
      tags: ['Sprinkler Systems', 'Water Distribution', 'Efficiency Testing'],
      author: 'Prof. Robert Kumar',
      date: '2026-01-20',
      readTime: '11 min',
      peerReviewed: true,
    },
    {
      id: '10',
      title: 'Crop Selection for Water-Scarce Environments',
      summary: 'Identifying drought-resistant crop varieties and rotation strategies that maintain productivity while reducing water requirements by 40-60%.',
      category: 'agriculture',
      tags: ['Crop Selection', 'Drought Resistance', 'Sustainable Farming'],
      author: 'Dr. Patricia Gonzalez',
      date: '2026-01-18',
      readTime: '13 min',
      peerReviewed: true,
    },
    {
      id: '11',
      title: 'Remote Sensing for Agricultural Water Management',
      summary: 'Using satellite imagery and drone technology to monitor crop water stress, enabling targeted irrigation and reducing overall water consumption.',
      category: 'technology',
      tags: ['Remote Sensing', 'Satellite Imagery', 'Precision Agriculture'],
      author: 'Dr. Ahmed Khalil',
      date: '2026-01-15',
      readTime: '12 min',
      peerReviewed: true,
    },
    {
      id: '12',
      title: 'Subsurface Drip Irrigation in Row Crops',
      summary: 'Advanced SDI systems that deliver water directly to root zones, achieving 95% water efficiency and reducing evaporation and runoff losses.',
      category: 'irrigation',
      tags: ['Subsurface Irrigation', 'Row Crops', 'Water Efficiency'],
      author: 'Prof. Jennifer Lee',
      date: '2026-01-12',
      readTime: '10 min',
      peerReviewed: true,
    },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4"
          >
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-medium">Knowledge Base</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Water Conservation Wiki
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Peer-reviewed articles, research findings, and practical guides on water-efficient
            techniques for agriculture and daily life.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search articles, techniques, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 text-lg"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="whitespace-nowrap">
                {category.name} ({category.count})
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <strong>{filteredArticles.length}</strong> article{filteredArticles.length !== 1 ? 's' : ''}
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full p-6 hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    {article.peerReviewed && (
                      <Badge className="bg-green-100 text-green-700 mb-2">
                        Peer Reviewed
                      </Badge>
                    )}
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                      {article.title}
                    </h3>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" />
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {article.summary}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <span>{new Date(article.date).toLocaleDateString()}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
