import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Card, CardContent } from '@/components/ui/card'
import { Leaf, Calculator, MapPin, TrendingDown, Sparkles, ArrowRight, Info } from 'lucide-react-taro'
import Logo from '@/assets/logo.png'
import './index.css'

const GuidePage = () => {
  const features = [
    {
      iconType: 'calculator',
      title: '输入物品信息',
      description: '在首页输入您要回收的旧物名称和数量',
      color: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      iconType: 'sparkles',
      title: 'AI智能分析',
      description: 'AI智能体自动分析物品的碳足迹和生产材料',
      color: 'bg-emerald-100',
      iconColor: 'text-emerald-600'
    },
    {
      iconType: 'mappin',
      title: '溯源产地',
      description: '查询物品可能的原产地及生产材料来源',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      iconType: 'trendingdown',
      title: '计算减碳量',
      description: '评估旧物回收再利用可减少的碳排放量',
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    }
  ]

  const tips = [
    '常见的回收物品包括：旧手机、电子产品、塑料瓶、纸箱、衣物等',
    '准确的物品名称可以获得更精确的碳足迹计算结果',
    '碳足迹数据基于行业平均标准和生命周期评估方法',
    '距离计算基于原产地到广东揭阳的直线距离估算'
  ]

  const renderIcon = (iconType: string, iconColor: string, size: number = 24) => {
    const color = iconColor.replace('text-', '#')
    switch (iconType) {
      case 'calculator':
        return <Calculator size={size} color={color} />
      case 'sparkles':
        return <Sparkles size={size} color={color} />
      case 'mappin':
        return <MapPin size={size} color={color} />
      case 'trendingdown':
        return <TrendingDown size={size} color={color} />
      default:
        return <Info size={size} color={color} />
    }
  }

  return (
    <ScrollView className="min-h-screen bg-[var(--background)] pb-6" scrollY>
      {/* Header */}
      <View className="bg-white px-4 py-3">
        <View className="flex flex-col items-center gap-2">
          <Image
            className="w-[300px] h-[300px]"
            src={Logo}
            mode="aspectFit"
          />
          <Text className="block text-[var(--foreground)] text-lg font-bold">穆洋人校园碳足迹</Text>
          <Text className="block text-[var(--muted-foreground)] text-sm">使用说明</Text>
        </View>
      </View>

      {/* Introduction */}
      <View className="px-4 py-5">
        <Card className="shadow-md border-0 bg-gradient-to-r from-emerald-50 to-teal-50">
          <CardContent className="p-5">
            <View className="flex flex-row items-center gap-3 mb-3">
              <View className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                <Leaf size={24} color="#ffffff" />
              </View>
              <View className="flex-1">
                <Text className="block text-emerald-800 text-base font-semibold">关于本程序</Text>
                <Text className="block text-emerald-600 text-sm mt-1">
                  帮助您计算旧物回收的碳足迹，倡导绿色环保生活方式
                </Text>
              </View>
            </View>
          </CardContent>
        </Card>
      </View>

      {/* Features */}
      <View className="px-4 pb-4">
        <Text className="block text-[var(--muted-foreground)] text-sm font-medium mb-3">功能介绍</Text>
        <View className="flex flex-col gap-3">
          {features.map((item, index) => (
            <Card key={index} className="shadow-sm border-0">
              <CardContent className="p-4">
                <View className="flex flex-row items-center gap-4">
                  <View className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                    {renderIcon(item.iconType, item.iconColor)}
                  </View>
                  <View className="flex-1">
                    <Text className="block text-[var(--foreground)] text-base font-medium mb-1">
                      {item.title}
                    </Text>
                    <Text className="block text-[var(--muted-foreground)] text-sm">
                      {item.description}
                    </Text>
                  </View>
                </View>
              </CardContent>
            </Card>
          ))}
        </View>
      </View>

      {/* Usage Steps */}
      <View className="px-4 pb-4">
        <Text className="block text-[var(--muted-foreground)] text-sm font-medium mb-3">使用步骤</Text>
        <Card className="shadow-sm border-0">
          <CardContent className="p-4">
            <View className="flex flex-col gap-4">
              <View className="flex flex-row items-center gap-3">
                <View className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  1
                </View>
                <View className="flex-1">
                  <Text className="block text-[var(--foreground)] text-sm font-medium">打开首页</Text>
                  <Text className="block text-[var(--muted-foreground)] text-xs mt-1">
                    在首页的输入框中输入物品名称
                  </Text>
                </View>
              </View>
              <View className="flex items-center justify-center">
                <ArrowRight size={16} color="#34d399" style={{ transform: 'rotate(90deg)' }} />
              </View>
              <View className="flex flex-row items-center gap-3">
                <View className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  2
                </View>
                <View className="flex-1">
                  <Text className="block text-[var(--foreground)] text-sm font-medium">输入数量</Text>
                  <Text className="block text-[var(--muted-foreground)] text-xs mt-1">
                    输入要回收的物品数量（单位：件）
                  </Text>
                </View>
              </View>
              <View className="flex items-center justify-center">
                <ArrowRight size={16} color="#34d399" style={{ transform: 'rotate(90deg)' }} />
              </View>
              <View className="flex flex-row items-center gap-3">
                <View className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  3
                </View>
                <View className="flex-1">
                  <Text className="block text-[var(--foreground)] text-sm font-medium">点击计算</Text>
                  <Text className="block text-[var(--muted-foreground)] text-xs mt-1">
                    点击「计算碳足迹」按钮获取结果
                  </Text>
                </View>
              </View>
              <View className="flex items-center justify-center">
                <ArrowRight size={16} color="#34d399" style={{ transform: 'rotate(90deg)' }} />
              </View>
              <View className="flex flex-row items-center gap-3">
                <View className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  4
                </View>
                <View className="flex-1">
                  <Text className="block text-[var(--foreground)] text-sm font-medium">查看结果</Text>
                  <Text className="block text-[var(--muted-foreground)] text-xs mt-1">
                    查看碳足迹、减碳量、材料和距离等信息
                  </Text>
                </View>
              </View>
            </View>
          </CardContent>
        </Card>
      </View>

      {/* Tips */}
      <View className="px-4 pb-6">
        <Text className="block text-[var(--muted-foreground)] text-sm font-medium mb-3">温馨提示</Text>
        <Card className="shadow-sm border-0 bg-amber-50">
          <CardContent className="p-4">
            <View className="flex flex-col gap-3">
              {tips.map((tip, index) => (
                <View key={index} className="flex flex-row items-start gap-2">
                  <View className="w-2 h-2 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                  <Text className="block text-amber-800 text-sm flex-1">{tip}</Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>
      </View>

      {/* Footer */}
      <View className="px-4 pb-8 text-center">
        <Text className="block text-[var(--muted-foreground)] text-xs">
          穆洋人校园碳足迹 · 地理社团
        </Text>
        <Text className="block text-[var(--muted-foreground)] text-xs mt-1">
          倡导环保，从身边做起
        </Text>
      </View>
    </ScrollView>
  )
}

export default GuidePage
