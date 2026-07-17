import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Check, Send, Sparkles, Clock, MessageSquare, 
  Trash2, Mail, Phone, MapPin, Award, CheckCircle, ChevronRight 
} from 'lucide-react';
import { CreativeBrief } from '../types';

export default function CreativePlanner() {
  const contactEmail = 'lumi.qiu@broo.media';
  const formSubmitEndpoint = `https://formsubmit.co/ajax/${contactEmail}`;
  const [step, setStep] = useState(1);
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('video');
  const [budget, setBudget] = useState('10-30w');
  const [description, setDescription] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<CreativeBrief | null>(null);
  const [history, setHistory] = useState<CreativeBrief[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load submissions from localStorage on load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('brooo_briefs');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load briefs', e);
    }
  }, []);

  const services = [
    { id: 'video', label: '视频制作服务', eng: 'Film & Video' },
    { id: 'account', label: '自媒体服务', eng: 'Social Media' },
    { id: 'ai-photo', label: 'AI制作服务', eng: 'AI Production' },
  ];

  const budgets = [
    { id: '5-10w', label: '5万 - 10万 CNY', desc: '适合单一优质视频、基础VI设计或单月社交代运营。' },
    { id: '10-30w', label: '10万 - 30万 CNY', desc: '推荐选择。适合中等体量微电影、整套品牌视觉或季度整合营销。' },
    { id: '30-100w', label: '30万 - 100w CNY', desc: '适合年度品牌大片、全渠道新品宣发或核心博主深度共创。' },
    { id: '100w+', label: '100万+ CNY (战略级)', desc: '品牌年度全域服务，深度打通视觉、视频与红人声量矩阵。' },
  ];

  const handleNextStep = () => {
    if (step === 1 && !serviceType) return;
    if (step === 2 && !budget) return;
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const sendBriefEmail = async (brief: CreativeBrief) => {
    const response = await fetch(formSubmitEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        _subject: `不若传媒官网共创 Brief - ${brief.clientName}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: brief.email,
        _url: window.location.href,
        source: 'brooo 官网共创表单',
        clientName: brief.clientName,
        email: brief.email,
        phone: brief.phone || '未填写',
        serviceType: brief.serviceType,
        budget: brief.budget,
        description: brief.description,
        createdAt: brief.createdAt,
      }),
    });

    if (!response.ok) {
      throw new Error('Brief email submission failed');
    }
  };

  const openEmailDraft = (brief: CreativeBrief) => {
    const subject = `不若传媒官网共创 Brief - ${brief.clientName}`;
    const body = [
      '你好，不若传媒：',
      '',
      '我通过官网提交了一份共创 Brief，信息如下：',
      '',
      `称呼：${brief.clientName}`,
      `邮箱：${brief.email}`,
      `手机：${brief.phone || '未填写'}`,
      `服务类型：${brief.serviceType}`,
      `预算范围：${brief.budget}`,
      `提交时间：${brief.createdAt}`,
      '',
      '项目需求：',
      brief.description,
      '',
      '期待你们联系我。',
    ].join('\n');

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!clientName || !email) {
      alert('请填写您的称呼和联系邮箱，方便我们与您取得联系。');
      return;
    }

    const newBrief: CreativeBrief = {
      id: 'brief-' + Date.now(),
      clientName,
      email,
      phone,
      serviceType: services.find(s => s.id === serviceType)?.label || serviceType,
      budget: budgets.find(b => b.id === budget)?.label || budget,
      description: description || '暂无详细描述，期待面对面沟通。',
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
      status: 'pending'
    };

    setIsSubmitting(true);

    try {
      await sendBriefEmail(newBrief);
    } catch (err) {
      console.error(err);
      alert(`提交暂时失败，请稍后再试，或直接发送邮件至 ${contactEmail}`);
      setIsSubmitting(false);
      return;
    }

    // Save to local list and localStorage
    const updatedHistory = [newBrief, ...history];
    setHistory(updatedHistory);
    try {
      localStorage.setItem('brooo_briefs', JSON.stringify(updatedHistory));
    } catch (err) {
      console.error(err);
    }

    setSubmittedBrief(newBrief);
    setStep(4); // Show success & AI response
    setIsSubmitting(false);
  };

  const handleDeleteBrief = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem('brooo_briefs', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setStep(1);
    setClientName('');
    setEmail('');
    setPhone('');
    setDescription('');
    setSubmittedBrief(null);
  };

  // Generate a customized response from Brooo Strategist based on selections
  const getStrategistResponse = () => {
    if (!submittedBrief) return '';

    return [
      `\u60a8\u597d ${clientName}\uff0c\u6211\u4eec\u662f\u4e0d\u82e5\u4f20\u5a92 (brooo Media) \u8054\u5408\u521b\u59cb\u56e2\u961f\u3002`,
      '\u975e\u5e38\u611f\u8c22\u60a8\u5bf9\u4e0d\u82e5\u7684\u4fe1\u4efb\uff01',
      `\u6211\u4eec\u5df2\u7ecf\u6536\u5230\u60a8\u63d0\u4ea4\u7684\u300a${submittedBrief.serviceType}\u300b\u5171\u521b brief\u3002`,
      '',
      '\u3010\u4e0b\u4e00\u6b65\u5b89\u6392\u3011\uff1a',
      '\u6211\u4eec\u5c06\u5728\u6536\u5230\u4fe1\u606f\u540e24\u5c0f\u65f6\u5185\u4e0e\u60a8\u53d6\u5f97\u8054\u7cfb\uff0c\u671f\u5f85\u4e0e\u60a8\u6df1\u8c08\u3002',
    ].join('\n');
  };

  return (
    <section id="brief-builder" className="py-20 md:py-24 bg-[#F5F2EA] border-t border-[#EBE8DF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Column Left: Information Panel */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono font-medium tracking-[0.3em] text-brand-gold uppercase block mb-3">
                START CO-CREATION · 灵感共创
              </span>
              <h2 className="text-3xl md:text-5xl font-sans text-brand-charcoal font-black tracking-tighter leading-tight">
                <span className="inline-block origin-left transition-transform duration-300 ease-out hover:scale-[1.035] cursor-default">与其等待灵感，</span>
                <span className="block font-black mt-1 origin-left transition-transform duration-300 ease-out hover:scale-[1.035] cursor-default">不若开始行动。</span>
              </h2>
              <p className="hover-text-soft text-sm text-brand-muted leading-relaxed font-light mt-6">
                在这里提交您的品牌想法，让我们一起通过美学与叙事将其化为商业奇迹。我们不提倡生硬的买卖，而是将您的 brief 视为我们共同孕育的艺术品。
              </p>
            </div>

            {/* Offline Contact Details */}
            <div className="bg-brand-beige border border-[#EBE8DF] p-6 rounded-2xl space-y-4 shadow-xs">
              <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block border-b border-[#EBE8DF]/60 pb-2">
                DIRECT CONTACT · 直接联系
              </span>
              
              <div className="flex items-center space-x-3 text-xs text-brand-charcoal">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span className="font-mono">{contactEmail}</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-brand-charcoal">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                <span>杭州市西湖区润丰园区3号楼6002</span>
              </div>
            </div>
          </div>

          {/* Column Right: Interactive Brief Form or Success Result */}
          <div className="lg:col-span-7 bg-brand-beige border border-[#EBE8DF] rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg relative flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              {step < 4 ? (
                <motion.div
                  key="brief-form-steps"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-5"
                >
                  {/* Step Indicators */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EBE8DF] pb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold bg-brand-charcoal text-brand-gold w-5 h-5 rounded-full flex items-center justify-center">
                        {step}
                      </span>
                      <span className="text-xs font-semibold text-brand-charcoal font-sans">
                        {step === 1 && '选择您所需的服务领域'}
                        {step === 2 && '明确您的合理预算范畴'}
                        {step === 3 && '完善项目信息与联系方式'}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-brand-muted">Step {step} of 3</span>
                  </div>

                  {/* STEP 1: Service Type Selection */}
                  {step === 1 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <p className="text-xs text-brand-muted font-light mb-4">
                        我们在以下四个核心方向拥有雄厚的创意实力。请选择您当前最紧迫、最具共创意愿的一个模块：
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
                        {services.map((srv) => (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => setServiceType(srv.id)}
                            className={`p-4 sm:p-5 rounded-2xl text-left min-w-0 border cursor-pointer transition-all duration-300 ${
                              serviceType === srv.id
                                ? 'bg-brand-charcoal text-brand-beige border-brand-charcoal shadow-md'
                                : 'bg-[#FAF9F6] border-[#EBE8DF] text-brand-charcoal hover:border-brand-gold/60'
                            }`}
                            id={`planner-service-${srv.id}`}
                          >
                            <span className="text-sm font-semibold block">{srv.label}</span>
                            <span className={`text-[9px] font-mono tracking-wider uppercase mt-1 block leading-relaxed ${
                              serviceType === srv.id ? 'text-brand-gold' : 'text-brand-muted'
                            }`}>
                              {srv.eng}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Budget Choice */}
                  {step === 2 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <p className="text-xs text-brand-muted font-light mb-4">
                        预算的多寡决定了创意的广度与执行标准。我们尊重每一份预算，并将尽其所能做出最具性价比的质感输出：
                      </p>
                      <div className="space-y-3">
                        {budgets.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setBudget(b.id)}
                            className={`w-full p-4 rounded-xl text-left border cursor-pointer transition-all duration-300 flex items-start justify-between gap-4 ${
                              budget === b.id
                                ? 'bg-brand-charcoal text-brand-beige border-brand-charcoal shadow-md'
                                : 'bg-[#FAF9F6] border-[#EBE8DF] text-brand-charcoal hover:border-brand-gold/60'
                            }`}
                            id={`planner-budget-${b.id}`}
                          >
                            <div className="pr-4">
                              <span className="text-sm font-semibold block">{b.label}</span>
                              <span className={`text-[11px] font-light mt-0.5 block ${
                                budget === b.id ? 'text-brand-beige/80' : 'text-brand-muted'
                              }`}>
                                {b.desc}
                              </span>
                            </div>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              budget === b.id ? 'border-brand-gold bg-brand-gold' : 'border-[#EBE8DF]'
                            }`}>
                              {budget === b.id && <Check className="w-3 h-3 text-brand-charcoal" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Client Info & Summary Description */}
                  {step === 3 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-wider text-brand-muted uppercase block">
                            您的称呼 CLIENT NAME *
                          </label>
                          <input
                            type="text"
                            required
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            placeholder="如：林先生 / 张女士 / 某品牌运营官"
                            className="w-full bg-[#FAF9F6] border border-[#EBE8DF] rounded-xl px-4 py-3 text-xs text-brand-charcoal focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                            id="planner-input-name"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono tracking-wider text-brand-muted uppercase block">
                            您的联系邮箱 EMAIL *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="我们将在24小时内发送大纲及预约会议"
                            className="w-full bg-[#FAF9F6] border border-[#EBE8DF] rounded-xl px-4 py-3 text-xs text-brand-charcoal focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                            id="planner-input-email"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono tracking-wider text-brand-muted uppercase block">
                          手机号码 CONTACT PHONE (选填)
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="留手机可方便商务专员快速回电"
                          className="w-full bg-[#FAF9F6] border border-[#EBE8DF] rounded-xl px-4 py-3 text-xs text-brand-charcoal focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                          id="planner-input-phone"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono tracking-wider text-brand-muted uppercase block">
                          创意描述/诉求 PROJECT BRIEF *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="请简要告诉我们您想做什么，您的品牌或产品是什么，或者您有什么特别的视觉想法。即便只有寥寥几句也没关系。"
                          className="w-full bg-[#FAF9F6] border border-[#EBE8DF] rounded-xl px-4 py-3 text-xs text-brand-charcoal focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold resize-none"
                          id="planner-input-desc"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between border-t border-[#EBE8DF] pt-6 mt-6">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="text-xs font-semibold text-brand-muted hover:text-brand-charcoal cursor-pointer flex items-center space-x-1 py-2 px-4 rounded-full border border-transparent hover:border-[#EBE8DF]"
                        id="planner-back-btn"
                      >
                        返回上一步
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="w-full sm:w-auto bg-brand-charcoal hover:bg-brand-charcoal/90 text-brand-beige text-xs font-semibold tracking-wider px-5 sm:px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                        id="planner-next-btn"
                      >
                        <span>继续</span>
                        <ChevronRight className="w-4 h-4 text-brand-gold" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold/90 disabled:opacity-60 disabled:cursor-not-allowed text-brand-charcoal text-xs font-semibold tracking-wider px-5 sm:px-7 py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-brand-gold/10 cursor-pointer"
                        id="planner-submit-btn"
                      >
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span>提交共创 Brief</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                /* STEP 4: Success Message & Immediate AI Strategist Diagnosis */
                <motion.div
                  key="brief-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 text-emerald-600 bg-emerald-50 border border-emerald-100 px-5 py-4 rounded-2xl">
                    <CheckCircle className="w-6 h-6 shrink-0" />
                    <div>
                      <span className="text-sm font-semibold block">Brief 提交成功！</span>
                    </div>
                  </div>

                  {/* Immersive Strategist response block */}
                  <div className="bg-brand-charcoal text-brand-beige p-5 md:p-6 rounded-2xl border border-brand-gold/20 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-brand-beige/10 pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 bg-brand-gold rounded-full flex items-center justify-center text-brand-charcoal text-xs font-bold font-serif shadow-inner">
                          BR
                        </div>
                        <div>
                          <span className="text-xs font-semibold block">brooo</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono bg-brand-beige/10 text-brand-gold px-2.5 py-1 rounded-md">
                        REAL-TIME RESPONSE
                      </span>
                    </div>

                    <div className="text-xs leading-6 font-light whitespace-pre-line text-brand-beige/90 select-text">
                      {getStrategistResponse()}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center justify-between border-t border-[#EBE8DF] pt-5">
                    <span className="text-[10px] text-brand-muted font-light">期待我们接下来的美学碰撞</span>
                    {false && submittedBrief && (
                      <button
                        onClick={() => openEmailDraft(submittedBrief)}
                        className="text-xs font-semibold text-brand-charcoal hover:bg-brand-charcoal/5 border border-brand-charcoal/20 px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                        id="planner-email-draft-btn"
                      >
                        打开邮件草稿
                      </button>
                    )}
                    <button
                      onClick={resetForm}
                      className="text-xs font-semibold text-brand-charcoal hover:bg-brand-charcoal/5 border border-brand-charcoal/20 px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                      id="planner-reset-btn"
                    >
                      重新制作 Brief
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>


          </div>

        </div>
      </div>
    </section>
  );
}
