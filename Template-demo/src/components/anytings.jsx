import { motion } from 'framer-motion';
import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Camera, Heart, Star, TrendingUp, Map, Box, Image } from 'lucide-react';

export default function ReactEcosystemDemo() {
  const [activeTab, setActiveTab] = useState('charts');

  // 图表数据
  const chartData = [
    { name: '1月', 销量: 400, 收入: 2400 },
    { name: '2月', 销量: 300, 收入: 1398 },
    { name: '3月', 销量: 200, 收入: 9800 },
    { name: '4月', 销量: 278, 收入: 3908 },
    { name: '5月', 销量: 189, 收入: 4800 },
    { name: '6月', 销量: 239, 收入: 3800 }
  ];

  // 轮播图数据
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { id: 1, title: '轮播图 1', color: 'from-blue-500 to-cyan-500' },
    { id: 2, title: '轮播图 2', color: 'from-purple-500 to-pink-500' },
    { id: 3, title: '轮播图 3', color: 'from-orange-500 to-red-500' }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const tabs = [
    { id: 'charts', name: '📊 图表', icon: TrendingUp },
    { id: 'carousel', name: '🎠 轮播', icon: Image },
    { id: 'icons', name: '🎨 图标', icon: Star },
    { id: 'svg', name: '🖼️ SVG', icon: Box },
    { id: 'scroll', name: '✨ 滚动', icon: Camera }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      
      {/* 顶部标题 */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center py-12"
      >
        <h1 className="text-5xl font-bold mb-4">React 常用库演示</h1>
        <p className="text-gray-400 text-lg">这个demo在artifacts中已经内置了这些库</p>
      </motion.div>

      {/* Tab 导航 */}
      <div className="flex justify-center gap-2 mb-8 px-4 flex-wrap">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === tab.id 
                ? 'bg-blue-500 shadow-lg shadow-blue-500/50' 
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <tab.icon size={18} />
            {tab.name}
          </motion.button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-20">
        
        {/* 📊 图表示例 - Recharts */}
        {activeTab === 'charts' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-gray-800 p-6 rounded-xl">
              <h2 className="text-2xl font-bold mb-4">📊 Recharts - 折线图</h2>
              <p className="text-gray-400 mb-4">最适合React的图表库，组件化设计</p>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="销量" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="收入" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl">
              <h2 className="text-2xl font-bold mb-4">📊 Recharts - 柱状图</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar dataKey="销量" fill="#8b5cf6" />
                  <Bar dataKey="收入" fill="#ec4899" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}

        {/* 🎠 轮播图示例 */}
        {activeTab === 'carousel' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 p-6 rounded-xl"
          >
            <h2 className="text-2xl font-bold mb-4">🎠 简易轮播图示例</h2>
            <p className="text-gray-400 mb-6">实际项目推荐使用 Swiper 或 React Slick</p>
            
            <div className="relative overflow-hidden rounded-xl" style={{ height: '400px' }}>
              {slides.map((slide, index) => (
                <motion.div
                  key={slide.id}
                  className={`absolute inset-0 bg-gradient-to-r ${slide.color} flex items-center justify-center`}
                  initial={false}
                  animate={{
                    x: `${(index - currentSlide) * 100}%`,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  <div className="text-center">
                    <h3 className="text-6xl font-bold">{slide.title}</h3>
                    <p className="text-xl mt-4">滑动查看更多</p>
                  </div>
                </motion.div>
              ))}

              {/* 左右按钮 */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-3 rounded-full"
              >
                ←
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-3 rounded-full"
              >
                →
              </button>

              {/* 指示器 */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 🎨 图标示例 - Lucide React */}
        {activeTab === 'icons' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 p-6 rounded-xl"
          >
            <h2 className="text-2xl font-bold mb-4">🎨 Lucide React - 图标库</h2>
            <p className="text-gray-400 mb-6">轻量级、美观的图标库（这个demo已内置）</p>
            
            <div className="grid grid-cols-4 md:grid-cols-6 gap-6">
              {[
                { Icon: Heart, name: 'Heart' },
                { Icon: Star, name: 'Star' },
                { Icon: Camera, name: 'Camera' },
                { Icon: TrendingUp, name: 'TrendingUp' },
                { Icon: Map, name: 'Map' },
                { Icon: Box, name: 'Box' }
              ].map(({ Icon, name }) => (
                <motion.div
                  key={name}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="flex flex-col items-center gap-2 p-4 bg-gray-700 rounded-lg cursor-pointer"
                >
                  <Icon size={32} />
                  <span className="text-sm text-gray-400">{name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 🖼️ SVG示例 */}
        {activeTab === 'svg' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 p-6 rounded-xl"
          >
            <h2 className="text-2xl font-bold mb-4">🖼️ SVG 在 React 中使用</h2>
            <p className="text-gray-400 mb-6">React原生支持SVG，可以直接写在JSX里</p>
            
            <div className="flex justify-around items-center flex-wrap gap-8">
              {/* SVG 圆形动画 */}
              <motion.svg width="120" height="120" viewBox="0 0 120 120">
                <motion.circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1, rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </motion.svg>

              {/* SVG 多边形 */}
              <motion.svg width="120" height="120" viewBox="0 0 120 120">
                <motion.polygon
                  points="60,10 110,100 10,100"
                  fill="#10b981"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                />
              </motion.svg>

              {/* SVG 路径动画 */}
              <motion.svg width="120" height="120" viewBox="0 0 120 120">
                <motion.path
                  d="M 60 10 L 110 110 L 10 110 Z"
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth="4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.svg>
            </div>
          </motion.div>
        )}

        {/* ✨ 滚动动画示例 */}
        {activeTab === 'scroll' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-gray-800 p-6 rounded-xl">
              <h2 className="text-2xl font-bold mb-4">✨ Framer Motion 滚动效果</h2>
              <p className="text-gray-400 mb-6">向下滚动查看动画 ↓</p>
            </div>

            {[1, 2, 3, 4, 5].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: item % 2 === 0 ? 100 : -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 p-8 rounded-xl"
              >
                <h3 className="text-2xl font-bold">卡片 {item}</h3>
                <p className="mt-2">滚动到这里时，我会从{item % 2 === 0 ? '右侧' : '左侧'}滑入</p>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>

      {/* 底部提示 */}
      <div className="text-center py-8 text-gray-500">
        <p>💡 这个demo展示了已内置的库，实际项目中需要 npm install 安装</p>
      </div>
    </div>
  );
}