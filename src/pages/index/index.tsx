import { View, Text, Image } from '@tarojs/components'
import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Network } from '@/network'
import { Leaf, Factory, MapPin, TrendingDown, Search, Plus, Navigation, TreePine, Globe } from 'lucide-react-taro'
import Logo from '@/assets/logo.png'
import './index.css'

// API基础URL - 阿里云服务器地址
const API_BASE = 'http://8.218.115.218:3000/api'

// 类型定义
interface CarbonItem {
  name: string
  category: string
  carbonPerUnit: number
  reuseReduction: number
  material: string
}

interface CalculationResult {
  itemName: string
  quantity: number
  carbonFootprint: number
  reuseReduction: number
  totalCarbon: number
  transportCarbon: number
  savedCarbon: number
  material: string
  origin: string
  distance: number
  category: string
  isCustom: boolean
  trees: number
}

// 揭阳坐标
const JIEYANG = { lat: 23.5438, lon: 116.3726 }

// Haversine公式计算距离
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return Math.round(R * c)
}

const IndexPage = () => {
  const [itemName, setItemName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [originCity, setOriginCity] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [error, setError] = useState('')
  const [searchResults, setSearchResults] = useState<CarbonItem[]>([])
  const [showSearch, setShowSearch] = useState(false)
  const [showCustomModal, setShowCustomModal] = useState(false)
  const [customName, setCustomName] = useState('')
  const [customCategory, setCustomCategory] = useState('')
  const [customCarbon, setCustomCarbon] = useState('')
  const [categories, setCategories] = useState<string[]>([])
  const [dbLoading, setDbLoading] = useState(true)

  // 初始化：加载API数据
  useEffect(() => {
    loadInitialData()
  }, [])

  // 加载类别和城市数据
  const loadInitialData = async () => {
    try {
      console.log('正在从API加载数据...')
      
      // 并行请求类别和城市数据
      const [catRes, cityRes] = await Promise.all([
        Network.request({ url: `${API_BASE}/categories` }),
        Network.request({ url: `${API_BASE}/cities` })
      ])

      console.log('类别数据:', catRes)
      console.log('城市数据:', cityRes)

      if (catRes.data?.code === 200) {
        setCategories(catRes.data.data || [])
      }

      // 城市数据由API管理，无需在前端存储

      setDbLoading(false)
    } catch (err) {
      console.error('加载数据失败:', err)
      setDbLoading(false)
      // 加载失败时使用本地备用数据
      setCategories(['衣物', '电器', '电子配件', '塑料', '金属', '纸类', '玻璃', '家具', '厨具', '文具', '玩具', '运动', '家居', '其他'])
      Taro.showToast({
        title: '数据加载失败，使用本地数据',
        icon: 'none',
        duration: 2000
      })
    }
  }

  // 搜索物品
  const handleSearch = async (keyword: string) => {
    setItemName(keyword)
    if (keyword.trim() && keyword.length >= 1) {
      try {
        const res = await Network.request({
          url: `${API_BASE}/items/search`,
          data: { q: keyword }
        })
        console.log('搜索结果:', res.data)
        if (res.data?.code === 200) {
          const items = res.data.data?.items || []
          setSearchResults(items)
          setShowSearch(items.length > 0 && items.length < 50)
        }
      } catch (err) {
        console.error('搜索失败:', err)
      }
    } else {
      setSearchResults([])
      setShowSearch(false)
    }
  }

  // 选择物品
  const selectItem = (item: CarbonItem) => {
    setItemName(item.name)
    setShowSearch(false)
    setSearchResults([])
  }

  // 添加自定义物品
  const addCustomItem = () => {
    if (!customName.trim()) {
      setError('请输入物品名称')
      return
    }
    if (!customCarbon.trim() || Number.isNaN(Number(customCarbon)) || Number(customCarbon) <= 0) {
      setError('请输入有效的碳排放值(kg CO2/件)')
      return
    }
    
    setItemName(customName.trim())
    setShowCustomModal(false)
    setCustomName('')
    setCustomCategory('')
    setCustomCarbon('')
    setError('')
    
    Taro.showToast({
      title: `已添加"${customName.trim()}"`,
      icon: 'success'
    })
  }

  // 计算碳足迹 - 调用远程API
  const handleCalculate = async () => {
    if (!itemName.trim()) {
      setError('请选择或输入物品名称')
      return
    }
    if (!quantity.trim() || Number.isNaN(Number(quantity)) || Number(quantity) <= 0) {
      setError('请输入有效的数量')
      return
    }
    if (!originCity.trim()) {
      setError('请输入原产地城市')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await Network.request({
        url: `${API_BASE}/calculate`,
        method: 'POST',
        data: {
          itemName: itemName.trim(),
          quantity: parseInt(quantity),
          originCity: originCity.trim()
        }
      })

      console.log('计算结果:', res.data)

      if (res.data?.code === 200) {
        const data = res.data.data
        setResult({
          itemName: data.itemName,
          quantity: data.quantity,
          carbonFootprint: data.carbonFootprint,
          reuseReduction: data.reuseReduction,
          totalCarbon: data.totalCarbon,
          transportCarbon: data.transportCarbon,
          savedCarbon: data.savedCarbon,
          material: data.material,
          origin: data.origin,
          distance: data.distance,
          category: data.category,
          isCustom: data.category === '其他' && data.carbonFootprint === 2.5,
          trees: data.trees || Math.round(data.savedCarbon / 21 * 10) / 10
        })
      } else {
        // API返回错误，使用本地计算
        calculateLocally()
      }
    } catch (err) {
      console.error('API调用失败，使用本地计算:', err)
      // API调用失败时使用本地计算
      calculateLocally()
    }

    setLoading(false)
  }

  // 本地计算（备用方案）
  const calculateLocally = async () => {
    const qty = Number(quantity)
    
    // 尝试从API获取物品数据
    let matchedItem: CarbonItem | null = null
    try {
      const res = await Network.request({
        url: `${API_BASE}/items/search`,
        data: { q: itemName }
      })
      if (res.data?.code === 200 && res.data.data?.items?.length > 0) {
        matchedItem = res.data.data.items[0]
      }
    } catch (err) {
      console.error('本地搜索失败:', err)
    }

    // 计算距离
    let distance = 500
    let displayOrigin = originCity

    try {
      const cityRes = await Network.request({
        url: `${API_BASE}/cities/search`,
        data: { q: originCity }
      })
      if (cityRes.data?.code === 200 && cityRes.data.data?.cities?.length > 0) {
        const city = cityRes.data.data.cities[0]
        distance = calculateDistance(city.lat, city.lon, JIEYANG.lat, JIEYANG.lon)
        displayOrigin = city.name
      }
    } catch (err) {
      console.error('城市查询失败:', err)
      Taro.showToast({
        title: '城市未识别，使用默认距离',
        icon: 'none',
        duration: 2000
      })
    }

    const transportCarbon = Math.round(distance * 0.00005 * qty * 1000) / 1000

    if (matchedItem) {
      const totalCarbon = matchedItem.carbonPerUnit * qty + transportCarbon
      const savedCarbon = matchedItem.carbonPerUnit * qty * (matchedItem.reuseReduction / 100)
      
      setResult({
        itemName: matchedItem.name,
        quantity: qty,
        carbonFootprint: matchedItem.carbonPerUnit,
        reuseReduction: matchedItem.reuseReduction,
        totalCarbon: Math.round(totalCarbon * 100) / 100,
        transportCarbon: transportCarbon,
        savedCarbon: Math.round(savedCarbon * 100) / 100,
        material: matchedItem.material,
        origin: displayOrigin,
        distance: distance,
        category: matchedItem.category,
        isCustom: false,
        trees: Math.round(savedCarbon / 21 * 10) / 10
      })
    } else {
      const estimatedCarbon = 2.5 * qty + transportCarbon
      const estimatedSaved = 2.5 * qty * 0.6
      setResult({
        itemName: itemName,
        quantity: qty,
        carbonFootprint: 2.5,
        reuseReduction: 60,
        totalCarbon: Math.round(estimatedCarbon * 100) / 100,
        transportCarbon: transportCarbon,
        savedCarbon: Math.round(estimatedSaved * 100) / 100,
        material: '综合材料',
        origin: displayOrigin,
        distance: distance,
        category: '其他',
        isCustom: true,
        trees: Math.round(estimatedSaved / 21 * 10) / 10
      })
    }
  }

  return (
    <View className="min-h-screen bg-gradient-to-b from-green-50 to-white pb-24">
      {/* Logo区域 */}
      <View className="flex flex-col items-center pt-6 pb-4">
        <Image
          src={Logo}
          className="w-40 h-40"
          mode="aspectFit"
        />
        <Text className="block mt-3 text-xl font-bold text-green-700">
          穆洋人校园碳足迹
        </Text>
        <Text className="block mt-1 text-sm text-gray-500">
          绿色低碳，从回收开始
        </Text>
      </View>

      {/* 搜索区域 */}
      <View className="px-4 mb-4">
        <View className="bg-white rounded-2xl shadow-sm p-4">
          <Text className="block text-sm font-medium text-gray-700 mb-2">物品名称</Text>
          <View className="relative">
            <View className="flex items-center bg-gray-50 rounded-xl px-4 py-3">
              <Search size={18} color="#9CA3AF" className="mr-2" />
              <Input
                className="flex-1 bg-transparent text-base"
                placeholder="输入或搜索物品名称"
                value={itemName}
                onInput={(e: any) => handleSearch(e.detail.value)}
              />
            </View>
            
            {/* 搜索结果下拉 */}
            {showSearch && (
              <View className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
                {searchResults.slice(0, 15).map((item, index) => (
                  <View
                    key={index}
                    className="px-4 py-3 border-b border-gray-100 last:border-b-0"
                    onClick={() => selectItem(item)}
                  >
                    <Text className="block text-sm font-medium text-gray-800">{item.name}</Text>
                    <Text className="block text-xs text-gray-400 mt-1">{item.category}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          <Text className="block text-sm font-medium text-gray-700 mt-4 mb-2">数量（件）</Text>
          <View className="bg-gray-50 rounded-xl px-4 py-3">
            <Input
              className="w-full bg-transparent text-base"
              type="number"
              placeholder="请输入数量"
              value={quantity}
              onInput={(e: any) => setQuantity(e.detail.value)}
            />
          </View>

          <Text className="block text-sm font-medium text-gray-700 mt-4 mb-2">原产地（生产城市）</Text>
          <View className="bg-gray-50 rounded-xl px-4 py-3">
            <Input
              className="w-full bg-transparent text-base"
              placeholder="如：上海、广州、北京、浙江等"
              value={originCity}
              onInput={(e: any) => setOriginCity(e.detail.value)}
            />
          </View>
          <Text className="block text-xs text-gray-400 mt-1">
            支持输入城市名或省份名，系统将自动计算到揭阳的距离
          </Text>
	
          {error && (
            <Text className="block text-red-500 text-sm mt-2 text-center">{error}</Text>
          )}

          <Button
            className="w-full mt-4 bg-green-600 hover:bg-green-700"
            onClick={handleCalculate}
            disabled={loading}
          >
            {loading ? (
              <View className="flex items-center">
                <View className="animate-spin mr-2">⟳</View>
                <Text className="text-white">计算中...</Text>
              </View>
            ) : (
              <View className="flex items-center">
                <Navigation size={18} color="#fff" className="mr-2" />
                <Text className="text-white font-medium">计算碳足迹</Text>
              </View>
            )}
          </Button>
          
          {/* 新增自定义物品按钮 */}
          <View 
            className="mt-3 flex items-center justify-center"
            onClick={() => setShowCustomModal(true)}
          >
            <Plus size={16} color="#16A34A" className="mr-1" />
            <Text className="text-sm text-green-600">物品不在列表？点击新增</Text>
          </View>
        </View>
      </View>

      {/* 快捷分类 */}
      <View className="px-4 mb-4">
        <View className="flex items-center justify-between mb-2">
          <Text className="block text-sm font-medium text-gray-700">快捷分类</Text>
          {dbLoading && <Text className="text-xs text-gray-400">加载中...</Text>}
        </View>
        <View className="flex flex-wrap gap-2">
          {categories.map((cat, index) => (
            <View
              key={index}
              className="bg-green-50 rounded-full px-3 py-1"
              onClick={() => {
                setItemName(cat)
                handleSearch(cat)
              }}
            >
              <Text className="text-xs text-green-700">{cat}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 结果展示弹窗 */}
      {result && (
        <View className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <View className="bg-white w-full max-w-sm rounded-2xl overflow-hidden">
            {/* 标题栏 */}
            <View className="bg-gradient-to-r from-green-500 to-emerald-600 p-4">
              <View className="flex items-center justify-between">
                <View>
                  <Text className="text-white text-lg font-bold">
                    {result.itemName} × {result.quantity}件
                  </Text>
                  <Text className="block text-green-100 text-sm mt-1">
                    {result.category}类 {result.isCustom && '· 自定义'}
                  </Text>
                </View>
                <View 
                  className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center"
                  onClick={() => setResult(null)}
                >
                  <Text className="text-white text-lg">×</Text>
                </View>
              </View>
            </View>

            {/* 内容区域 */}
            <View className="p-4">
              {/* 核心数据 */}
              <View className="flex gap-3 mb-4">
                <View className="flex-1 bg-red-50 rounded-xl p-3 text-center">
                  <Factory size={20} color="#DC2626" className="mx-auto mb-1" />
                  <Text className="block text-xl font-bold text-red-600">
                    {result.totalCarbon}
                  </Text>
                  <Text className="block text-xs text-red-500">kg CO2 总排放</Text>
                </View>
                <View className="flex-1 bg-green-50 rounded-xl p-3 text-center">
                  <TrendingDown size={20} color="#16A34A" className="mx-auto mb-1" />
                  <Text className="block text-xl font-bold text-green-600">
                    {result.savedCarbon}
                  </Text>
                  <Text className="block text-xs text-green-500">kg CO2 减碳量</Text>
                </View>
              </View>

              {/* 详细数据 */}
              <View className="space-y-3">
                <View className="flex items-center justify-between py-2 border-b border-gray-100">
                  <View className="flex items-center">
                    <Leaf size={16} color="#16A34A" className="mr-2" />
                    <Text className="block text-sm text-gray-600">单品碳足迹</Text>
                  </View>
                  <Text className="block text-sm font-medium text-gray-800">
                    {result.carbonFootprint} kg CO2/件
                  </Text>
                </View>

                <View className="flex items-center justify-between py-2 border-b border-gray-100">
                  <View className="flex items-center">
                    <MapPin size={16} color="#6366F1" className="mr-2" />
                    <Text className="block text-sm text-gray-600">运输距离</Text>
                  </View>
                  <Text className="block text-sm font-medium text-gray-800">
                    {result.distance} km → 揭阳
                  </Text>
                </View>

                <View className="flex items-center justify-between py-2 border-b border-gray-100">
                  <View className="flex items-center">
                    <Globe size={16} color="#F59E0B" className="mr-2" />
                    <Text className="block text-sm text-gray-600">运输碳排放</Text>
                  </View>
                  <Text className="block text-sm font-medium text-gray-800">
                    {result.transportCarbon} kg CO2
                  </Text>
                </View>

                <View className="flex items-center justify-between py-2 border-b border-gray-100">
                  <View className="flex items-center">
                    <TrendingDown size={16} color="#8B5CF6" className="mr-2" />
                    <Text className="block text-sm text-gray-600">再利用减碳</Text>
                  </View>
                  <Text className="block text-sm font-medium text-gray-800">
                    {result.reuseReduction}%
                  </Text>
                </View>

                <View className="flex items-center justify-between py-2 border-b border-gray-100">
                  <View className="flex items-center">
                    <TreePine size={16} color="#059669" className="mr-2" />
                    <Text className="block text-sm text-gray-600">相当于种树</Text>
                  </View>
                  <Text className="block text-sm font-medium text-green-600">
                    {result.trees} 棵/年
                  </Text>
                </View>

                <View className="flex items-center justify-between py-2">
                  <View className="flex items-center">
                    <Leaf size={16} color="#6B7280" className="mr-2" />
                    <Text className="block text-sm text-gray-600">主要材料</Text>
                  </View>
                  <Text className="block text-sm text-gray-500">
                    {result.material}
                  </Text>
                </View>
              </View>

              {/* 说明文字 */}
              <View className="mt-4 p-3 bg-gray-50 rounded-xl">
                <Text className="block text-xs text-gray-500 leading-relaxed">
                  {result.isCustom 
                    ? '注：此物品为估算值，实际碳排放可能因品牌、工艺等因素有所不同。'
                    : '碳足迹数据基于产品全生命周期(LCA)评估，包含原材料、生产、运输等环节。'}
                </Text>
              </View>

              <Button
                className="w-full mt-4 bg-gray-100 text-gray-700 hover:bg-gray-200"
                onClick={() => setResult(null)}
              >
                <Text>关闭</Text>
              </Button>
            </View>
          </View>
        </View>
      )}

      {/* 自定义物品弹窗 */}
      {showCustomModal && (
        <View className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <View className="bg-white w-full max-w-sm rounded-2xl overflow-hidden">
            <View className="bg-gradient-to-r from-green-500 to-emerald-600 p-4">
              <View className="flex items-center justify-between">
                <Text className="text-white text-lg font-bold">新增自定义物品</Text>
                <View 
                  className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center"
                  onClick={() => setShowCustomModal(false)}
                >
                  <Text className="text-white text-lg">×</Text>
                </View>
              </View>
            </View>

            <View className="p-4">
              <Text className="block text-sm font-medium text-gray-700 mb-2">物品名称</Text>
              <View className="bg-gray-50 rounded-xl px-4 py-3 mb-4">
                <Input
                  className="w-full bg-transparent text-base"
                  placeholder="请输入物品名称"
                  value={customName}
                  onInput={(e: any) => setCustomName(e.detail.value)}
                />
              </View>

              <Text className="block text-sm font-medium text-gray-700 mb-2">物品类别（选填）</Text>
              <View className="bg-gray-50 rounded-xl px-4 py-3 mb-4">
                <Input
                  className="w-full bg-transparent text-base"
                  placeholder="如：衣物、电器、文具等"
                  value={customCategory}
                  onInput={(e: any) => setCustomCategory(e.detail.value)}
                />
              </View>

              <Text className="block text-sm font-medium text-gray-700 mb-2">碳排放值 (kg CO2/件)</Text>
              <View className="bg-gray-50 rounded-xl px-4 py-3 mb-4">
                <Input
                  className="w-full bg-transparent text-base"
                  type="digit"
                  placeholder="请输入该物品每件的碳排放量"
                  value={customCarbon}
                  onInput={(e: any) => setCustomCarbon(e.detail.value)}
                />
              </View>

              <Text className="block text-xs text-gray-400 mb-4">
                提示：常见物品碳排放参考值：
                {'\n'}• 塑料瓶：0.1kg | 塑料袋：0.05kg
                {'\n'}• 纸箱：0.5kg | 书本：3kg
                {'\n'}• 手机：70kg | 服装：5-15kg
              </Text>

              <View className="flex gap-3">
                <Button
                  className="flex-1 bg-gray-100 text-gray-700"
                  onClick={() => setShowCustomModal(false)}
                >
                  <Text>取消</Text>
                </Button>
                <Button
                  className="flex-1 bg-green-600"
                  onClick={addCustomItem}
                >
                  <Text className="text-white">确认添加</Text>
                </Button>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}

export default IndexPage
