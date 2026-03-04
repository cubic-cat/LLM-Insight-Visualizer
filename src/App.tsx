// @ts-nocheck
import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from 'recharts';
import { models, benchmarkLabels, BenchmarkType, benchmarkColors } from './data/llmData';
import { Brain, Code, Calculator, BookOpen, Cpu, DollarSign, TrendingUp, Award, Sparkles } from 'lucide-react';
import './App.css';

type Currency = 'USD' | 'CNY';
type ViewMode = 'performance' | 'pricing' | 'value';

function App() {
  const [activeBenchmark, setActiveBenchmark] = useState<BenchmarkType>('mmlu');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [viewMode, setViewMode] = useState<ViewMode>('performance');

  // Filter models that have data for the current benchmark
  const filteredModels = useMemo(() => {
    return models.filter((m) => m.benchmarks[activeBenchmark] !== null);
  }, [activeBenchmark]);

  // Get capability data for radar chart
  const capabilityData = useMemo(() => {
    return models.slice(0, 7).map((m) => ({
      subject: m.model,
      text: m.capabilities.text ? 100 : 0,
      audio: m.capabilities.audio ? 100 : 0,
      video: m.capabilities.video ? 100 : 0,
      image: m.capabilities.image ? 100 : 0,
      code: m.capabilities.code ? 100 : 0,
      reasoning: m.capabilities.reasoning ? 100 : 0,
    }));
  }, []);

  // Price comparison data
  const priceData = useMemo(() => {
    return models.map((m) => ({
      name: m.model,
      input: currency === 'USD' ? m.pricing.inputUSD : m.pricing.inputCNY,
      output: currency === 'USD' ? m.pricing.outputUSD : m.pricing.outputCNY,
      color: m.color,
      provider: m.provider,
    }));
  }, [currency]);

  // Value map data (price vs performance)
  const valueData = useMemo(() => {
    return models
      .filter((m) => m.benchmarks.mmlu !== null || m.benchmarks.gpqa !== null)
      .map((m) => ({
        name: m.model,
        x: m.benchmarks.mmlu || m.benchmarks.gpqa || 0,
        y: currency === 'USD' ? m.pricing.inputUSD : m.pricing.inputCNY,
        z: m.pricing.contextLength / 1000,
        color: m.color,
        provider: m.provider,
        country: m.country,
      }));
  }, [currency]);

  const formatContextLength = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label || payload[0]?.payload?.name}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value?.toFixed?.(2) || entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const BenchmarkButton = ({
    type,
    isActive,
    onClick,
  }: {
    type: BenchmarkType;
    isActive: boolean;
    onClick: () => void;
  }) => (
    <button
      className={`benchmark-btn ${isActive ? 'active' : ''}`}
      onClick={onClick}
      style={{ '--btn-color': benchmarkColors[type] } as React.CSSProperties}
    >
      {type === 'mmlu' && <BookOpen size={16} />}
      {type === 'mmluPro' && <Brain size={16} />}
      {type === 'gpqa' && <Cpu size={16} />}
      {type === 'humaneval' && <Code size={16} />}
      {type === 'swbench' && <TrendingUp size={16} />}
      {type === 'math500' && <Calculator size={16} />}
      <span>{benchmarkLabels[type].name}</span>
    </button>
  );

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Sparkles className="logo-icon" />
            <h1>LLM Insight Visualizer</h1>
          </div>
          <nav className="nav">
            <button
              className={`nav-btn ${viewMode === 'performance' ? 'active' : ''}`}
              onClick={() => setViewMode('performance')}
            >
              <Brain size={18} />
              Performance
            </button>
            <button
              className={`nav-btn ${viewMode === 'pricing' ? 'active' : ''}`}
              onClick={() => setViewMode('pricing')}
            >
              <DollarSign size={18} />
              Pricing
            </button>
            <button
              className={`nav-btn ${viewMode === 'value' ? 'active' : ''}`}
              onClick={() => setViewMode('value')}
            >
              <Award size={18} />
              Value
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <h2>The State of Major LLMs</h2>
          <p>A Data-Driven Comparison</p>
          <div className="hero-tags">
            <span className="tag">Azure OpenAI</span>
            <span className="tag">Google</span>
            <span className="tag">Meta</span>
            <span className="tag">通义千问</span>
            <span className="tag">字节跳动</span>
            <span className="tag">Minimax</span>
            <span className="tag">智谱AI</span>
          </div>
        </div>
      </section>

      {/* Performance Section */}
      {viewMode === 'performance' && (
        <section className="section">
          <div className="section-header">
            <h3>
              <Brain className="section-icon" />
              Model Capability Comparison
            </h3>
            <p>Select a benchmark to compare model performance across different tasks</p>
          </div>

          {/* Benchmark Selector */}
          <div className="benchmark-selector">
            {(Object.keys(benchmarkLabels) as BenchmarkType[]).map((type) => (
              <BenchmarkButton
                key={type}
                type={type}
                isActive={activeBenchmark === type}
                onClick={() => setActiveBenchmark(type)}
              />
            ))}
          </div>

          {/* Benchmark Description */}
          <div className="benchmark-info">
            <h4>{benchmarkLabels[activeBenchmark].name}</h4>
            <p>{benchmarkLabels[activeBenchmark].description}</p>
          </div>

          {/* Bar Chart */}
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={filteredModels} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="model"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  interval={0}
                  height={80}
                />
                <YAxis
                  tick={{ fill: '#94a3b8' }}
                  domain={[0, 100]}
                  label={{ value: 'Score (%)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey={`benchmarks.${activeBenchmark}`} radius={[8, 8, 0, 0]}>
                  {filteredModels.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Capability Radar Chart */}
          <div className="section-header" style={{ marginTop: '3rem' }}>
            <h3>
              <Cpu className="section-icon" />
              Multi-Dimensional Capability Radar
            </h3>
          </div>
          <div className="radar-container">
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={capabilityData}>
                <PolarGrid stroke="rgba(255,255,255,0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b' }} />
                <Radar name="Text" dataKey="text" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                <Radar name="Audio" dataKey="audio" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.3} />
                <Radar name="Video" dataKey="video" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
                <Radar name="Image" dataKey="image" stroke="#ec4899" fill="#ec4899" fillOpacity={0.3} />
                <Radar name="Code" dataKey="code" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} />
                <Radar name="Reasoning" dataKey="reasoning" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} />
                <Legend />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      {viewMode === 'pricing' && (
        <section className="section">
          <div className="section-header">
            <h3>
              <DollarSign className="section-icon" />
              Token Pricing Comparison
            </h3>
            <p>Compare input and output token prices across major LLM providers</p>
          </div>

          {/* Currency Toggle */}
          <div className="currency-toggle">
            <button
              className={`currency-btn ${currency === 'USD' ? 'active' : ''}`}
              onClick={() => setCurrency('USD')}
            >
              USD
            </button>
            <button
              className={`currency-btn ${currency === 'CNY' ? 'active' : ''}`}
              onClick={() => setCurrency('CNY')}
            >
              CNY
            </button>
          </div>

          {/* Price Bar Chart */}
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={450}>
              <BarChart data={priceData} layout="vertical" margin={{ top: 20, right: 30, left: 120, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" tick={{ fill: '#94a3b8' }} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} width={110} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="input" name={`Input (${currency}/1M)`} fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="output" name={`Output (${currency}/1M)`} fill="#ec4899" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Price Cards Grid */}
          <div className="price-cards">
            {models.slice(0, 6).map((m) => (
              <div key={m.id} className="price-card" style={{ borderColor: m.color }}>
                <div className="price-card-header">
                  <span className="provider-badge" style={{ backgroundColor: m.color }}>
                    {m.provider}
                  </span>
                </div>
                <h4>{m.model}</h4>
                <div className="price-details">
                  <div className="price-row">
                    <span>Input</span>
                    <span className="price-value">
                      {currency === 'USD' ? `$${m.pricing.inputUSD}` : `¥${m.pricing.inputCNY}`}
                      <small>/1M</small>
                    </span>
                  </div>
                  <div className="price-row">
                    <span>Output</span>
                    <span className="price-value">
                      {currency === 'USD' ? `$${m.pricing.outputUSD}` : `¥${m.pricing.outputCNY}`}
                      <small>/1M</small>
                    </span>
                  </div>
                  <div className="price-row context">
                    <span>Context</span>
                    <span className="context-value">{formatContextLength(m.pricing.contextLength)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Value Section */}
      {viewMode === 'value' && (
        <section className="section">
          <div className="section-header">
            <h3>
              <Award className="section-icon" />
              Cost-Performance Analysis
            </h3>
            <p>Find the best value models - high performance at low cost</p>
          </div>

          {/* Scatter Plot */}
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={450}>
              <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="Performance"
                  tick={{ fill: '#94a3b8' }}
                  domain={[40, 100]}
                  label={{ value: 'Benchmark Score', position: 'insideBottom', fill: '#94a3b8', offset: -10 }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Price"
                  tick={{ fill: '#94a3b8' }}
                  label={{ value: `Price (${currency}/1M)`, angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                />
                <ZAxis type="number" dataKey="z" range={[100, 400]} name="Context" />
                <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                <Legend />
                {valueData.map((entry, index) => (
                  <Scatter
                    key={index}
                    name={entry.name}
                    data={[entry]}
                    fill={entry.color}
                    shape={entry.country === 'CN' ? 'circle' : 'square'}
                  >
                    <Tooltip
                      content={() => (
                        <div className="scatter-tooltip">
                          <p className="scatter-title">{entry.name}</p>
                          <p>Score: {entry.x?.toFixed?.(1) || entry.x}</p>
                          <p>Price: {currency === 'USD' ? `$${entry.y?.toFixed?.(2)}` : `¥${entry.y?.toFixed?.(2)}`}</p>
                          <p>Context: {formatContextLength(entry.z * 1000)}</p>
                          <p>Provider: {entry.provider}</p>
                        </div>
                      )}
                    />
                  </Scatter>
                ))}
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* Value Recommendations */}
          <div className="value-grid">
            <div className="value-card best-overall" style={{ borderColor: '#10a37f' }}>
              <Award className="value-icon" />
              <h4>Best Overall Value</h4>
              <p className="model-name">MiniMax M2.5</p>
              <p className="model-desc">Excellent balance of performance and cost</p>
              <div className="value-stats">
                <span>MMLU: 85.0%</span>
                <span>HumanEval: 89.6%</span>
                <span>SWE-bench: 80.2%</span>
              </div>
            </div>
            <div className="value-card best-coding" style={{ borderColor: '#3b82f6' }}>
              <Code className="value-icon" />
              <h4>Best for Coding</h4>
              <p className="model-name">GLM-4.7</p>
              <p className="model-desc">Highest HumanEval score at 94.2%</p>
              <div className="value-stats">
                <span>HumanEval: 94.2%</span>
                <span>MMLU: 90.1%</span>
                <span>Price: $0.28/M</span>
              </div>
            </div>
            <div className="value-card best-math" style={{ borderColor: '#6046e7' }}>
              <Calculator className="value-icon" />
              <h4>Best for Math</h4>
              <p className="model-name">Qwen3-Max</p>
              <p className="model-desc">Outstanding MATH-500 at 98.4%</p>
              <div className="value-stats">
                <span>MATH-500: 98.4%</span>
                <span>GPQA: 79.0%</span>
                <span>Price: $0.35/M</span>
              </div>
            </div>
            <div className="value-card budget-friendly" style={{ borderColor: '#fe4d2e' }}>
              <DollarSign className="value-icon" />
              <h4>Budget Friendly</h4>
              <p className="model-name">豆包 Pro</p>
              <p className="model-desc">Lowest price at ¥0.8/1M input</p>
              <div className="value-stats">
                <span>Input: ¥0.8/M</span>
                <span>Output: ¥2.0/M</span>
                <span>Context: 32K</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>Data sourced from official model厂商官网, Hugging Face评测官网, and 官方媒体消息</p>
        <p className="disclaimer">
          Prices and scores are subject to change. Please verify with official sources before making decisions.
        </p>
      </footer>
    </div>
  );
}

export default App;
