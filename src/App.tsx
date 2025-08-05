import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import VoiceLab from './pages/VoiceLab';
import SoulflowPlan from './pages/SoulflowPlan';
import FlowZone from './pages/FlowZone';
import MySoul from './pages/MySoul';
import ZenMarket from './pages/ZenMarket';

// 获取基础路径，处理生产环境的子路径
// 在生成应用时，这个值会被替换为实际的仓库名
const basename = import.meta.env.PROD ? '/paraflow-6bbf805a' : '';

function App() {
  return (
    <Router basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/voicelab" element={<VoiceLab />} />
          <Route path="/soulflow-plan" element={<SoulflowPlan />} />
          <Route path="/flowzone" element={<FlowZone />} />
          <Route path="/mysoul" element={<MySoul />} />
          <Route path="/zenmarket" element={<ZenMarket />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;