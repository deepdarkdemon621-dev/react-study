import { motion } from 'framer-motion';

export default function FramerBasics() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* 1. 基础动画 - 页面加载时自动播放 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">1. 基础动画（initial + animate）</h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-blue-500 text-white p-8 rounded-lg text-center"
          >
            页面加载时我会淡入并放大
          </motion.div>
        </section>

        {/* 2. hover 动画 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">2. 悬停动画（whileHover）</h2>
          <motion.button
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              boxShadow: "0px 0px 20px rgba(59, 130, 246, 0.8)"
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-purple-500 text-white px-8 py-4 rounded-lg font-semibold"
          >
            鼠标悬停试试
          </motion.button>
        </section>

        {/* 3. 滚动触发动画 - 这是最常用的 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">3. 滚动触发动画（whileInView）</h2>
          <p className="text-gray-300 mb-4">向下滚动查看效果 ↓</p>
          
          <div className="space-y-6">
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: item * 0.1 }}
                viewport={{ once: true }} // 只触发一次
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-6 rounded-lg"
              >
                卡片 {item} - 滚动到这里时我会从左侧滑入
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. 弹簧动画 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">4. 弹簧效果（spring transition）</h2>
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 100,
              damping: 10
            }}
            viewport={{ once: true }}
            className="bg-green-500 text-white p-8 rounded-lg text-center"
          >
            我会像弹簧一样弹下来
          </motion.div>
        </section>

        {/* 5. 交错动画 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">5. 交错动画（staggerChildren）</h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
            className="grid grid-cols-3 gap-4"
          >
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.div
                key={item}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="bg-orange-500 text-white p-6 rounded-lg text-center aspect-square flex items-center justify-center font-bold text-2xl"
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 6. 组合效果 */}
        <section className="pb-20">
          <h2 className="text-2xl font-bold text-white mb-6">6. 组合多种效果</h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white p-8 rounded-lg text-center cursor-pointer"
          >
            我结合了滚动、悬停和点击效果！
          </motion.div>
        </section>

      </div>
    </div>
  );
}