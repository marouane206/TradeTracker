import React, { useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          // Also animate children if they have stagger-children class
          const staggerChildren = entry.target.querySelector('.stagger-children');
          if (staggerChildren) {
            staggerChildren.classList.add('animate-in');
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return ref;
};

const HomePage = () => {
  const heroRef = useScrollAnimation();
  const featuresRef = useScrollAnimation();
  const statsRef = useScrollAnimation();
  const metricsRef = useScrollAnimation();
  const howItWorksRef = useScrollAnimation();
  const ctaRef = useScrollAnimation();
  return (
    <div className="min-h-screen text-white" style={{backgroundColor: '#0f0f14'}}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md transition-all duration-300 ease-in-out" style={{backgroundColor: 'rgb(15, 15, 20)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)'}}>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded"></div>
          <span className="text-xl font-bold">TradeTracker</span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <Link href="#" className="text-gray-300 hover:text-white nav-link">Home</Link>
          <Link href="#" className="text-gray-300 hover:text-white nav-link">About</Link>
          <Link href="#" className="text-gray-300 hover:text-white nav-link">Contact</Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 text-sm border border-gray-600 rounded hover:bg-gray-800">
            Start Free Trial
          </button>
          <button className="px-4 py-2 text-sm rounded hover:opacity-80" style={{backgroundColor: '#1A1AE5'}}>
            Log In
          </button>
        </div>
      </nav>

      <div className="overflow-hidden" style={{backgroundColor: '#1a1a20'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

        body {
          font-family: 'Space Grotesk', sans-serif !important;
        }
        
        .scroll-animate {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .scroll-animate:not(.animate-in) {
          opacity: 0;
          transform: translateY(50px);
        }
        
        .stagger-children.animate-in > * {
          opacity: 1;
          transform: translateY(0);
        }
        
        /* Smooth navigation effects */
        nav {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }
        
        nav:hover {
          background-color: rgba(15, 15, 20, 0.95) !important;
        }
        
        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }
        
        .nav-link:hover::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 1px;
        }
        
        .scroll-animate-left {
          opacity: 0;
          transform: translateX(-50px);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .scroll-animate-left.animate-in {
          opacity: 1;
          transform: translateX(0);
        }
        
        .scroll-animate-right {
          opacity: 0;
          transform: translateX(50px);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .scroll-animate-right.animate-in {
          opacity: 1;
          transform: translateX(0);
        }
        
        .scroll-animate-scale {
          opacity: 0;
          transform: scale(0.9);
          transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .scroll-animate-scale.animate-in {
          opacity: 1;
          transform: scale(1);
        }
        
        .stagger-children > * {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .scroll-animate .stagger-children > * {
          opacity: 0;
          transform: translateY(30px);
        }
        
        .scroll-animate.animate-in .stagger-children > *:nth-child(1) { 
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.1s; 
        }
        .scroll-animate.animate-in .stagger-children > *:nth-child(2) { 
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.2s; 
        }
        .scroll-animate.animate-in .stagger-children > *:nth-child(3) { 
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.3s; 
        }
        .scroll-animate.animate-in .stagger-children > *:nth-child(4) { 
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.4s; 
        }
      `}</style>

      {/* Hero Section */}
      <section ref={heroRef} className="relative px-6 py-45 scroll-animate">
        {/* Background Graph */}
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/assets/home/graph.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-2xl text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-7 mt-15 whitespace-nowrap">
              Master Your Trades: Manual Journaling  
              <br />
              <span className="text-blue-400">& AI Insights</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8">
            Take control of your trading with manual journaling, enhanced by AI-powered insights to analyze performance and predict market moves.
            </p>
            <button className="px-8 py-4 text-white font-semibold rounded-lg hover:opacity-80 transition-colors" style={{backgroundColor: '#1A1AE5'}}>
              Start Manual Journaling
            </button>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section ref={featuresRef} className="px-6 py-16 scroll-animate" style={{backgroundColor: '#1A1A24'}}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Key Features</h2>
          <p className="text-gray-400 text-center mb-12">
            Explore the powerful tools that will revolutionize your trading strategy.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {/* Feature 1 */}
            <div className="p-6 rounded-lg" style={{backgroundColor: '#1C1C26'}}>
              <div className="w-12 h-12 bg-blue-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Effortless Trade Logging</h3>
              <p className="text-gray-400 text-sm">
              Easily log your trade details manually, add personal notes, and upload screenshots to keep a comprehensive record of your trading activity.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-lg" style={{backgroundColor: '#1C1C26'}}>
              <div className="w-12 h-12 bg-green-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Performance Analysis</h3>
              <p className="text-gray-400 text-sm">
              Our AI identifies trading patterns, mistakes, and suggests improvements based on your manual entries.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-lg" style={{backgroundColor: '#1C1C26'}}>
              <div className="w-12 h-12 bg-purple-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Economic News Impact</h3>
              <p className="text-gray-400 text-sm">
              Analyze economic news and predict currency impacts with our AI to inform your trading decisions.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-lg" style={{backgroundColor: '#1C1C26'}}>
              <div className="w-12 h-12 bg-yellow-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Trading Journal</h3>
              <p className="text-gray-400 text-sm">
              Review trade details, notes, and screenshots in your personal journal to track your progress and refine your strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section ref={statsRef} className="px-6 pb-8 scroll-animate" style={{backgroundColor: '#1A1A24'}}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Elevate Your Trading: Precision & Growth
          </h2>
          <p className="text-gray-400 text-center mb-12">
          Traders using TraderTracker have reported significant improvements in their trading performance. Here's how:
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            {/* Stat 1 */}
            <div className="text-center p-6 rounded-lg" style={{backgroundColor: '#242430'}}>
              <div className="text-4xl font-bold text-blue-400 mb-2">Trades Logged</div>
              <div className="text-5xl font-bold mb-2">1,234,567+</div>
              <p className="text-gray-400">Total trades tracked by our community</p>
            </div>

            {/* Stat 2 */}
            <div className="text-center p-6 rounded-lg" style={{backgroundColor: '#242430'}}>
              <div className="text-4xl font-bold text-green-400 mb-2 whitespace-nowrap">Insights Generated</div>
              <div className="text-5xl font-bold mb-2">500,000+</div>
              <p className="text-gray-400">Active traders using our platform</p>
            </div>

            {/* Stat 3 */}
            <div className="text-center p-6 rounded-lg" style={{backgroundColor: '#242430'}}>
              <div className="text-4xl font-bold text-purple-400 mb-2 whitespace-nowrap">Strategies Refined</div>
              <div className="text-5xl font-bold mb-2">10,000+</div>
              <p className="text-gray-400">Trading strategies improved with AI insights</p>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Metrics Cards */}
      <section ref={metricsRef} className="px-6 pt-8 pb-16 scroll-animate" style={{backgroundColor: '#1A1A24'}}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 stagger-children">
            {/* Consistent Improvement */}
            <div className="text-center p-6 rounded-lg" style={{backgroundColor: '#242430'}}>
              <h3 className="text-lg font-semibold mb-4">Consistent Improvement</h3>
              <p className="text-gray-400 text-sm mb-4">
                Track your progress over time with detailed analytics and performance metrics.
              </p>
              <div className="text-2xl font-bold text-green-400">+15% avg</div>
              <p className="text-sm text-gray-500">Monthly improvement</p>
            </div>

            {/* Advanced Strategies */}
            <div className="text-center p-6 rounded-lg" style={{backgroundColor: '#242430'}}>
              <h3 className="text-lg font-semibold mb-4">Advanced Strategies</h3>
              <p className="text-gray-400 text-sm mb-4">
                Discover new trading strategies based on your historical performance data.
              </p>
              <div className="text-2xl font-bold text-blue-400">50+ strategies</div>
              <p className="text-sm text-gray-500">Available templates</p>
            </div>

            {/* Enhanced Performance */}
            <div className="text-center p-6 rounded-lg" style={{backgroundColor: '#242430'}}>
              <h3 className="text-lg font-semibold mb-4">Enhanced Performance</h3>
              <p className="text-gray-400 text-sm mb-4">
                AI-powered insights help you identify patterns and optimize your trading approach.
              </p>
              <div className="text-2xl font-bold text-purple-400">85% success</div>
              <p className="text-sm text-gray-500">User satisfaction rate</p>
            </div>
          </div>

          {/* Testimonial */}
          <div className="text-center mt-12">
            <p className="text-lg italic text-gray-300 mb-4">
              "My strategy is finally clear. Outstanding profitable trades." - A Trade Tracker User
            </p>
            <button className="px-6 py-3 text-white font-semibold rounded-lg hover:opacity-80" style={{backgroundColor: '#1A1AE5'}}>
              Start Tracking Your Trades
            </button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section ref={howItWorksRef} className="px-6 py-16 scroll-animate" style={{backgroundColor: '#1A1A24'}}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-left mb-12">How It Works</h2>
          
          <div className="relative">
            <div className="space-y-12 stagger-children">
              {/* Step 1 */}
              <div className="flex items-start relative">
                <div className="flex items-center justify-center flex-shrink-0 relative z-10 mr-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div className="pt-1">
                  <h3 className="text-xl font-semibold mb-2 text-white">Sign Up</h3>
                  <p className="text-gray-400">Create your free account in minutes.</p>
                </div>
                {/* Line segment after first step */}
                <div className="absolute left-3 top-8 h-12 w-0.5 bg-gray-600"></div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start relative">
                <div className="flex items-center justify-center flex-shrink-0 relative z-10 mr-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/>
                  </svg>
                </div>
                <div className="pt-1">
                  <h3 className="text-xl font-semibold mb-2 text-white">Log Your Trades</h3>
                  <p className="text-gray-400">Manually enter your trade details and notes.</p>
                </div>
                {/* Line segment after second step */}
                <div className="absolute left-3 top-8 h-12 w-0.5 bg-gray-600"></div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start relative">
                <div className="flex items-center justify-center flex-shrink-0 relative z-10 mr-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                  </svg>
                </div>
                <div className="pt-1">
                  <h3 className="text-xl font-semibold mb-2 text-white">Get Insights</h3>
                  <p className="text-gray-400">Receive personalized AI-driven analysis and predictions based on your logged trades.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section ref={ctaRef} className="px-6 py-20 text-center scroll-animate">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Elevate Your Trading?</h2>
          <button className="px-8 py-4 text-white font-semibold rounded-lg hover:opacity-80 transition-colors text-lg" style={{backgroundColor: '#1A1AE5'}}>
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-gray-800 rounded-b-2xl" style={{backgroundColor: '#0f0f14'}}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-8 mb-4 md:mb-0">
              <Link href="#" className="text-gray-400 hover:text-white text-sm">Home</Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">About Us</Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">Contact</Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">Privacy Policy</Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">Terms of Service</Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-6 h-6 bg-gray-600 rounded"></div>
              <div className="w-6 h-6 bg-gray-600 rounded"></div>
              <div className="w-6 h-6 bg-gray-600 rounded"></div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-800 text-center">
            <p className="text-gray-500 text-sm">
              © 2024 TradeTracker. All rights reserved. Empowering Your Trading Journey.
            </p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default HomePage;
