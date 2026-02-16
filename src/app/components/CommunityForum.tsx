import { useState } from 'react';
import { Users, MessageSquare, ThumbsUp, Reply, Search, Filter, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar } from './ui/avatar';
import { motion } from 'motion/react';

interface ForumPost {
  id: string;
  title: string;
  author: string;
  avatar: string;
  category: string;
  content: string;
  likes: number;
  replies: number;
  views: number;
  timestamp: string;
  tags: string[];
  trending?: boolean;
}

export function CommunityForum() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Discussions', count: 156 },
    { id: 'irrigation', name: 'Irrigation', count: 45 },
    { id: 'technology', name: 'Technology', count: 32 },
    { id: 'case-studies', name: 'Success Stories', count: 28 },
    { id: 'questions', name: 'Q&A', count: 51 },
  ];

  const forumPosts: ForumPost[] = [
    {
      id: '1',
      title: 'Drip irrigation success in arid climate - sharing our 3-year results',
      author: 'Carlos Martinez',
      avatar: 'CM',
      category: 'case-studies',
      content: 'After implementing drip irrigation across our 50-hectare farm in Southern Spain, we\'ve seen remarkable results. Water consumption reduced by 58%, and crop yields actually increased by 12%. Happy to answer questions!',
      likes: 142,
      replies: 28,
      views: 2341,
      timestamp: '2026-02-15T10:30:00Z',
      tags: ['drip irrigation', 'success story', 'arid climate'],
      trending: true,
    },
    {
      id: '2',
      title: 'Need advice on soil moisture sensor placement for vineyard',
      author: 'Sophie Laurent',
      avatar: 'SL',
      category: 'questions',
      content: 'I\'m installing soil moisture sensors in my 10-acre vineyard. What\'s the optimal placement density and depth for accurate readings? Working with clay-loam soil.',
      likes: 67,
      replies: 15,
      views: 892,
      timestamp: '2026-02-14T16:45:00Z',
      tags: ['sensors', 'vineyard', 'soil moisture'],
    },
    {
      id: '3',
      title: 'Machine learning model for predicting irrigation schedules - open source!',
      author: 'Dr. Priya Sharma',
      avatar: 'PS',
      category: 'technology',
      content: 'Our team developed an ML model that predicts optimal irrigation timing based on weather forecasts, soil data, and crop type. We\'ve open-sourced it! Already tested in 15 farms with 35% water savings on average.',
      likes: 234,
      replies: 43,
      views: 3567,
      timestamp: '2026-02-14T09:20:00Z',
      tags: ['machine learning', 'AI', 'open source', 'predictive analytics'],
      trending: true,
    },
    {
      id: '4',
      title: 'Rainwater harvesting system design for small farms',
      author: 'John Odhiambo',
      avatar: 'JO',
      category: 'irrigation',
      content: 'Looking to design a rainwater harvesting system for my 5-hectare farm in Kenya. What storage capacity should I target? Annual rainfall is around 800mm.',
      likes: 45,
      replies: 12,
      views: 634,
      timestamp: '2026-02-13T14:10:00Z',
      tags: ['rainwater harvesting', 'system design', 'storage'],
    },
    {
      id: '5',
      title: 'Comparing subsurface drip vs. surface drip for cotton',
      author: 'Ahmed Hassan',
      avatar: 'AH',
      category: 'irrigation',
      content: 'Has anyone compared subsurface drip irrigation (SDI) with surface drip for cotton cultivation? Interested in initial costs vs. long-term water savings.',
      likes: 89,
      replies: 21,
      views: 1245,
      timestamp: '2026-02-13T11:30:00Z',
      tags: ['subsurface drip', 'cotton', 'comparison'],
    },
    {
      id: '6',
      title: 'Greywater recycling regulations - what you need to know',
      author: 'Emily Chen',
      avatar: 'EC',
      category: 'questions',
      content: 'Researching greywater recycling for household garden irrigation. What are the key regulations and safety considerations? Specifically for California, but interested in global perspectives.',
      likes: 56,
      replies: 18,
      views: 987,
      timestamp: '2026-02-12T15:50:00Z',
      tags: ['greywater', 'regulations', 'safety'],
    },
    {
      id: '7',
      title: 'Reduced our farm water use by 62% - here\'s how',
      author: 'Maria Rodriguez',
      avatar: 'MR',
      category: 'case-studies',
      content: 'Combination of precision agriculture, IoT sensors, and deficit irrigation strategies transformed our water management. From 8,000 m³/hectare to 3,000 m³/hectare over 2 years.',
      likes: 198,
      replies: 35,
      views: 2876,
      timestamp: '2026-02-12T08:15:00Z',
      tags: ['success story', 'precision agriculture', 'IoT'],
      trending: true,
    },
    {
      id: '8',
      title: 'Best crop varieties for water-scarce regions?',
      author: 'David Thompson',
      avatar: 'DT',
      category: 'questions',
      content: 'Looking to transition to more drought-resistant crops. What varieties have you had success with in semi-arid conditions? Currently growing wheat and barley.',
      likes: 73,
      replies: 26,
      views: 1456,
      timestamp: '2026-02-11T13:40:00Z',
      tags: ['drought-resistant', 'crop selection', 'varieties'],
    },
    {
      id: '9',
      title: 'IoT integration with existing irrigation systems - practical guide',
      author: 'Lisa Park',
      avatar: 'LP',
      category: 'technology',
      content: 'Step-by-step guide on retrofitting traditional irrigation systems with IoT sensors and controllers. Did this for under $2,000 on our 20-acre farm.',
      likes: 167,
      replies: 31,
      views: 2134,
      timestamp: '2026-02-11T10:20:00Z',
      tags: ['IoT', 'retrofit', 'automation'],
    },
    {
      id: '10',
      title: 'Community water sharing cooperative - lessons learned',
      author: 'Roberto Silva',
      avatar: 'RS',
      category: 'case-studies',
      content: 'Our village established a water sharing cooperative for 12 farms. Sharing insights on governance, cost distribution, and technical setup. Overall 40% better water efficiency.',
      likes: 112,
      replies: 19,
      views: 1687,
      timestamp: '2026-02-10T16:30:00Z',
      tags: ['cooperative', 'community', 'collaboration'],
    },
  ];

  const filteredPosts = forumPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return '1 day ago';
    return `${diffInDays} days ago`;
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full mb-4"
          >
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">Community Forum</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Connect & Collaborate
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Share experiences, ask questions, and learn from water conservation experts
            and practitioners around the world.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">1,247</div>
            <div className="text-sm text-gray-600">Active Members</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-cyan-600">156</div>
            <div className="text-sm text-gray-600">Discussions</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-teal-600">892</div>
            <div className="text-sm text-gray-600">Solutions Shared</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">25</div>
            <div className="text-sm text-gray-600">Countries</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Categories
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{category.name}</span>
                      <span className="text-xs text-gray-500">{category.count}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t">
                <Button className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Start Discussion
                </Button>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search discussions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 py-6"
                />
              </div>
            </div>

            {/* Forum Posts */}
            <div className="space-y-4">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-6 hover:shadow-lg transition-all cursor-pointer">
                    <div className="flex gap-4">
                      {/* Avatar */}
                      <Avatar className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center font-semibold">
                        {post.avatar}
                      </Avatar>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                                {post.title}
                              </h3>
                              {post.trending && (
                                <Badge className="bg-orange-100 text-orange-700">
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                  Trending
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <span className="font-medium">{post.author}</span>
                              <span>•</span>
                              <span>{getTimeAgo(post.timestamp)}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-3 line-clamp-2">
                          {post.content}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{post.likes}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                            <Reply className="w-4 h-4" />
                            <span>{post.replies} replies</span>
                          </button>
                          <div className="flex items-center gap-1">
                            <span>{post.views.toLocaleString()} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No discussions found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
