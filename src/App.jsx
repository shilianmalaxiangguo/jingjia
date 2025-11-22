import { Button, Toast } from '@douyinfe/semi-ui-19'
import { create } from 'zustand'

// 创建一个简单的 zustand store 示例
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}))

function App() {
  const { count, increment, decrement } = useStore()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
        Vite + React + Semi Design + Tailwind CSS
      </h1>
      
      <div className="flex flex-col items-center gap-4">
        <p className="text-lg text-gray-600 dark:text-gray-400">
          使用 Zustand 状态管理
        </p>
        
        <div className="flex items-center gap-4">
          <Button onClick={decrement} theme="solid" type="danger">
            减少
          </Button>
          <span className="text-2xl font-semibold min-w-[60px] text-center">
            {count}
          </span>
          <Button 
            onClick={() => {
              increment()
              Toast.success({ content: '计数已增加！' })
            }} 
            theme="solid" 
            type="primary"
          >
            增加
          </Button>
        </div>
        
        <Button 
          onClick={() => Toast.info({ content: '欢迎使用 Semi Design！' })}
          theme="borderless"
        >
          点击测试 Toast
        </Button>
      </div>
    </div>
  )
}

export default App
