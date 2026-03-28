import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BookOpen,
  Users,
  TrendingUp,
  Globe,
  Brain,
  Database,
  Shield,
  Code,
  Smartphone,
  GraduationCap,
  Briefcase,
  Building,
  ChevronDown,
  ExternalLink,
  Target,
  Lightbulb,
  Award,
  Zap,
  CheckCircle,
  BarChart3,
} from 'lucide-react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  };

  // Updated statistics for 2024-2026
  const keyStats = [
    {
      icon: Globe,
      label: 'Internet Penetration',
      value: '83%',
      description: 'End of 2024',
      color: 'from-blue-600 to-blue-400',
    },
    {
      icon: CheckCircle,
      label: 'Digital ID Uptake',
      value: '90%+',
      description: '40 million Iraqis',
      color: 'from-green-600 to-green-400',
    },
    {
      icon: BarChart3,
      label: 'Digital Payments Market',
      value: '$26.1B',
      description: 'Projected 2025',
      color: 'from-purple-600 to-purple-400',
    },
    {
      icon: TrendingUp,
      label: 'Annual Growth Rate',
      value: '24%',
      description: '2025-2029',
      color: 'from-orange-600 to-orange-400',
    },
  ];

  const digitalEconomyComponents = [
    { icon: Database, title: 'البيانات الضخمة', subtitle: 'Big Data', description: 'تحليل وإدارة كميات ضخمة من البيانات' },
    { icon: Brain, title: 'الذكاء الاصطناعي', subtitle: 'AI & ML', description: 'تطبيقات ذكية وتعلم الآلة' },
    { icon: Shield, title: 'البلوكشين', subtitle: 'Blockchain', description: 'التقنيات الآمنة والعملات الرقمية' },
    { icon: Globe, title: 'المنصات الرقمية', subtitle: 'Digital Platforms', description: 'Amazon, Uber, TikTok وغيرها' },
    { icon: Smartphone, title: 'التجارة الإلكترونية', subtitle: 'E-Commerce', description: 'البيع والشراء عبر الإنترنت' },
    { icon: Users, title: 'الاقتصاد التشاركي', subtitle: 'Sharing Economy', description: 'مشاركة الموارد والخدمات' },
  ];

  const governmentInitiatives = [
    {
      title: 'الهوية الرقمية الموحدة',
      description: 'أكثر من 90% من العراقيين يمتلكون هوية رقمية موحدة (40 مليون شخص)',
      icon: CheckCircle,
      year: '2025',
    },
    {
      title: 'الخدمات الحكومية الإلكترونية',
      description: '859 جهة حكومية تبنت أجندة التحول الرقمي',
      icon: Building,
      year: '2025',
    },
    {
      title: 'التوقيع الإلكتروني',
      description: 'تم إطلاقه في سبتمبر 2025 وهو الآن يعمل بكامل طاقته',
      icon: Zap,
      year: 'سبتمبر 2025',
    },
    {
      title: 'البنية التحتية الرقمية',
      description: 'مشروع الألياف الضوئية الوطنية ومبادرات المدن الذكية',
      icon: Globe,
      year: 'جارٍ',
    },
  ];

  const technicalSkills = [
    'تحليل البيانات وعلوم البيانات (Data Analysis, SQL, Power BI)',
    'التسويق الرقمي (SEO, SEM, Social Media Marketing)',
    'تطوير الويب والموبايل (Web/Mobile Development)',
    'أمن المعلومات والسيبراني (Cybersecurity)',
    'الذكاء الاصطناعي وتعلم الآلة (AI & Machine Learning)',
    'الأنظمة السحابية (AWS, Azure, Google Cloud)',
  ];

  const softSkills = [
    'العمل عن بعد والتواصل الرقمي',
    'ريادة الأعمال الرقمية (Digital Entrepreneurship)',
    'التفكير التصميمي (Design Thinking)',
    'إدارة المشاريع الرقمية (Agile, Scrum)',
  ];

  const trainingPrograms = [
    {
      icon: GraduationCap,
      title: 'طلبة الجامعات',
      duration: '6 أشهر',
      description: 'تحويل الطالب من مستهلك رقمي إلى مشارك ومطور في الاقتصاد الرقمي',
      modules: [
        'مقدمة في الاقتصاد الرقمي والابتكار',
        'التحليل الرقمي وعلوم البيانات',
        'ريادة الأعمال الرقمية وتطوير النماذج الأولية',
        'البرمجة الأساسية (Python/JavaScript)',
        'التسويق الرقمي',
        'مشاريع تخرج تطبيقية',
      ],
    },
    {
      icon: Briefcase,
      title: 'الشباب العاطلين عن العمل',
      duration: '3 أشهر مكثفة',
      description: 'تأهيلهم للدخول الفعلي لسوق العمل الرقمي الحر أو الوظيفي',
      modules: [
        'مهارات العمل الحر عبر الإنترنت (Freelancing Platforms)',
        'تصميم واجهات المستخدم وتجربة المستخدم (UI/UX)',
        'المهارات الرقمية المطلوبة في السوق العالمي',
        'بناء مهارات تقنية حسب الطلب',
        'إعداد سيرة ذاتية رقمية وبروفايل مهني',
      ],
    },
    {
      icon: Building,
      title: 'موظفو الدولة',
      duration: '3 أشهر مسائية',
      description: 'رفع الكفاءة الرقمية للمساهمة في التحول الرقمي الحكومي',
      modules: [
        'التحول الرقمي وأثره على القطاع العام',
        'إدارة البيانات الحكومية وأمن المعلومات',
        'أتمتة الأعمال باستخدام أدوات بسيطة',
        'مهارات تحليل البيانات واتخاذ القرار',
        'أساسيات الحكومة الإلكترونية والبلوكشين',
      ],
    },
  ];

  const freeCourses = [
    {
      category: 'طلبة الجامعات',
      courses: [
        { name: 'Google Digital Garage – Fundamentals of Digital Marketing', provider: 'Google', type: 'شهادة مجانية معترف بها' },
        { name: 'CS50: Introduction to Computer Science', provider: 'Harvard', type: 'دورة برمجة شاملة' },
        { name: 'Data Science for Everyone', provider: 'edX', type: 'بدون برمجة، فهم تحليلي' },
      ],
    },
    {
      category: 'الشباب العاطلين عن العمل',
      courses: [
        { name: 'Social Media Marketing Professional Certificate', provider: 'Meta (Coursera)', type: 'مجاني عند طلب الدعم المالي' },
        { name: 'Google Career Certificates', provider: 'Google', type: 'برامج تدريب مهني' },
        { name: 'Freelancing on Upwork', provider: 'Udemy', type: 'كورسات مجانية ومدفوعة' },
      ],
    },
    {
      category: 'موظفو الدولة',
      courses: [
        { name: 'Digital Skills for Government', provider: 'Microsoft', type: 'تدريب مجاني + شهادات' },
        { name: 'Digital Skills for Work and Life', provider: 'FutureLearn – Accenture', type: 'تدريب سهل ومناسب' },
        { name: 'Data Analysis with Excel', provider: 'Rice University', type: 'عملي جداً للقطاع الحكومي' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 text-right" dir="rtl">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-200/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  الاقتصاد الرقمي للعراق
                </h1>
                <p className="text-sm text-slate-600">2024-2026 آفاق التحول الرقمي</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-2 space-x-reverse">
              {[
                { id: 'home', label: 'الرئيسية' },
                { id: 'definition', label: 'التعريف' },
                { id: 'initiatives', label: 'المبادرات' },
                { id: 'skills', label: 'المهارات' },
                { id: 'training', label: 'التدريب' },
                { id: 'platform', label: 'المنصة' },
              ].map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                >
                  {item.label}
                </Button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-emerald-200 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              العراق يدخل عصر الاقتصاد الرقمي
            </h2>
            <p className="text-xl md:text-2xl text-slate-700 mb-8 leading-relaxed">
              مع انتشار الإنترنت بنسبة 83% والهوية الرقمية لـ 90% من السكان، يشهد العراق تحولاً رقمياً غير مسبوق يفتح آفاقاً اقتصادية جديدة للشباب والمؤسسات.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {[
                { icon: TrendingUp, text: 'نمو 24% سنوياً' },
                { icon: Users, text: 'فرص للملايين' },
                { icon: Target, text: 'مستقبل واعد' },
              ].map((item, idx) => (
                <Badge key={idx} variant="secondary" className="px-4 py-2 text-base bg-white border-slate-200">
                  <item.icon className="w-4 h-4 ml-2" />
                  {item.text}
                </Badge>
              ))}
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg"
              onClick={() => scrollToSection('definition')}
            >
              اكتشف المزيد
              <ChevronDown className="w-5 h-5 mr-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">الأرقام الرئيسية (2024-2026)</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyStats.map((stat, idx) => (
              <Card key={idx} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="pb-3">
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-slate-900">{stat.value}</CardTitle>
                  <CardDescription className="text-slate-600">{stat.label}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-500">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Definition Section */}
      <section id="definition" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-4">ما هو الاقتصاد الرقمي؟</h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              استخدام التكنولوجيا الرقمية في إنتاج وتوزيع وتبادل واستهلاك السلع والخدمات بطرق مبتكرة وفعالة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {digitalEconomyComponents.map((component, idx) => (
              <Card key={idx} className="border-0 shadow-md hover:shadow-lg transition-all hover:translate-y-[-4px]">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <component.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{component.title}</CardTitle>
                  <CardDescription className="text-sm text-slate-500">{component.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 text-center">{component.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Initiatives */}
      <section id="initiatives" className="py-20 px-4 bg-gradient-to-r from-blue-50 to-emerald-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-4">مبادرات حكومية رائدة</h3>
            <p className="text-xl text-slate-600">إنجازات العراق في التحول الرقمي (2024-2025)</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {governmentInitiatives.map((initiative, idx) => (
              <Card key={idx} className="border-0 shadow-md hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center">
                      <initiative.icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="outline" className="text-xs">{initiative.year}</Badge>
                  </div>
                  <CardTitle className="text-lg">{initiative.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{initiative.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-4">المهارات الرقمية المطلوبة</h3>
            <p className="text-xl text-slate-600">ما يحتاجه سوق العمل العراقي الرقمي</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="border-0 shadow-lg p-8 bg-gradient-to-br from-blue-50 to-blue-100">
              <CardHeader className="mb-6">
                <div className="flex items-center space-x-4 space-x-reverse mb-4">
                  <Code className="w-8 h-8 text-blue-600" />
                  <CardTitle className="text-2xl">المهارات التقنية</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {technicalSkills.map((skill, idx) => (
                    <div key={idx} className="flex items-start space-x-3 space-x-reverse">
                      <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <p className="text-slate-700 leading-relaxed">{skill}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg p-8 bg-gradient-to-br from-emerald-50 to-emerald-100">
              <CardHeader className="mb-6">
                <div className="flex items-center space-x-4 space-x-reverse mb-4">
                  <Lightbulb className="w-8 h-8 text-emerald-600" />
                  <CardTitle className="text-2xl">المهارات الناعمة</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {softSkills.map((skill, idx) => (
                    <div key={idx} className="flex items-start space-x-3 space-x-reverse">
                      <CheckCircle className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                      <p className="text-slate-700 leading-relaxed">{skill}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section id="training" className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-4">برامج التدريب المقترحة</h3>
            <p className="text-xl text-slate-600">خارطة طريق لتأهيل الفئات المختلفة</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {trainingPrograms.map((program, idx) => (
              <Card key={idx} className="border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-blue-600 to-emerald-600"></div>
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <program.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl mb-2">{program.title}</CardTitle>
                  <Badge className="mx-auto mb-3 bg-blue-100 text-blue-700 border-0">{program.duration}</Badge>
                  <CardDescription className="text-sm leading-relaxed">{program.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {program.modules.map((module, moduleIdx) => (
                      <div key={moduleIdx} className="flex items-start space-x-2 space-x-reverse text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600">{module}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-4">الموارد التعليمية المجانية</h3>
            <p className="text-xl text-slate-600">كورسات عالمية معترف بها متاحة للجميع</p>
          </div>

          <Tabs defaultValue="طلبة الجامعات" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-slate-100">
              {['طلبة الجامعات', 'الشباب العاطلين عن العمل', 'موظفو الدولة'].map((category) => (
                <TabsTrigger key={category} value={category} className="data-[state=active]:bg-white">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {freeCourses.map((category, categoryIdx) => (
              <TabsContent key={categoryIdx} value={category.category}>
                <div className="grid md:grid-cols-2 gap-6">
                  {category.courses.map((course, courseIdx) => (
                    <Card key={courseIdx} className="border-0 shadow-md hover:shadow-lg transition-all">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-base mb-2">{course.name}</CardTitle>
                            <div className="flex items-center space-x-2 space-x-reverse mb-2">
                              <Award className="w-4 h-4 text-blue-600" />
                              <span className="text-sm font-medium text-blue-600">{course.provider}</span>
                            </div>
                            <CardDescription className="text-sm">{course.type}</CardDescription>
                          </div>
                          <ExternalLink className="w-5 h-5 text-slate-400 flex-shrink-0" />
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Platform Vision */}
      <section id="platform" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">منصة وطنية موحدة</h3>
            <p className="text-xl text-blue-100">رؤية لمستقبل التعليم الرقمي في العراق</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  title: 'الأهداف',
                  items: [
                    'توفير محتوى تدريبي موثوق ومجاني',
                    'ربط المتدربين بالمسارات العالمية',
                    'توحيد جهود التدريب الحكومية والمدنية',
                    'منح شهادات وطنية معترف بها',
                  ],
                },
                {
                  title: 'المكونات الأساسية',
                  items: [
                    'واجهة مستخدم بثلاث بوابات رئيسية',
                    'مكتبة مسارات تدريبية منظمة',
                    'نظام تتبع التقدم الشخصي',
                    'نظام شهادات وطنية رقمية',
                  ],
                },
              ].map((section, idx) => (
                <div key={idx}>
                  <h4 className="text-2xl font-bold mb-6">{section.title}</h4>
                  <div className="space-y-4">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start space-x-3 space-x-reverse">
                        <CheckCircle className="w-6 h-6 text-blue-200 mt-1 flex-shrink-0" />
                        <p className="text-lg text-blue-50">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Card className="border-0 bg-white/10 backdrop-blur-md text-white p-8">
              <CardHeader className="text-center mb-6">
                <CardTitle className="text-2xl text-white">النظرة المستقبلية</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-blue-50 text-center leading-relaxed">
                  من لا يملك حضوراً في الاقتصاد الرقمي سيكون مستهلكاً فقط. العراق يحتاج لبناء قدراته للإنتاج الرقمي، وهذا يبدأ بإعداد الشباب فكرياً ومهارياً. مع 60% من السكان تحت سن 25، والإنترنت متاحاً لـ 83%، الفرصة الآن ذهبية.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 space-x-reverse mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold">الاقتصاد الرقمي للعراق</h4>
                <p className="text-slate-400">2024-2026 آفاق التحول الرقمي</p>
              </div>
            </div>
            <p className="text-slate-400 mb-4 max-w-2xl mx-auto">
              منصة شاملة تجمع أحدث المعلومات والموارد حول التحول الرقمي في العراق، مع التركيز على تطوير المهارات والفرص الاقتصادية للشباب العراقي.
            </p>
            <div className="pt-6 border-t border-slate-700">
              <p className="text-sm text-slate-500">© 2026 جميع الحقوق محفوظة | تم إنشاؤه بواسطة Manus AI</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
