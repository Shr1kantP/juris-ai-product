import React from 'react';
import './App.css';
import CardSwap, { Card } from './components/CardSwap';
import timeImg from './assets/hero-imgs/time.jpg';
import preciseImg from './assets/hero-imgs/precise.webp';
import earsthImg from './assets/hero-imgs/earth.jpg';

import { Hourglass } from 'lucide-react';
import { ShieldCheck } from 'lucide-react';
import { Eye } from 'lucide-react';
import ShinyText from './components/ShinyText';




const App: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>

      <ShinyText
        text="Enterprise Legal Intelligence Platform for Law Enforcement & Legal Professionals"
        disabled={false}
        speed={3}
        className='custom-class'
      />

      <div style={{ height: '500px', position: 'relative' }}>
        <CardSwap
          width={600}
          height={400}
          cardDistance={60}
          verticalDistance={70}
          delay={5000}
          easing='elastic'
          pauseOnHover={false}
          skewAmount={6}
        >
          <Card className="flex flex-col overflow-hidden z-index=1">
            <div className="flex items-center gap-2 p-4">
              <Hourglass className="w-5 h-5 text-white" />
              <h3 className="text-white m-0">Time Saving</h3>
            </div>
            <hr className=" flex justify-center mx-0 my-0 border-white/100" />
            <div className="flex-1 overflow-hidden mx-0 my-0 border-white/100">
              <img src={timeImg} alt="Reduce FIR timeImg" className="w-full h-full object-cover" />
            </div>
          </Card>

          <Card className="flex flex-col overflow-hidden">
            <div className="flex items-center gap-2 p-4">
              <ShieldCheck className="w-5 h-5 text-white" />
              <h3 className="text-white m-0">Precision</h3>
            </div>
            <hr className=" flex justify-center mx-0 my-0 border-white/100" />
            <div className="flex-1 overflow-hidden mx-0 my-0 border-white/100">
              <img src={preciseImg} alt="Reduce FIR Time" className="w-full h-full object-cover" />
            </div>
          </Card>

          <Card className="flex flex-col overflow-hidden">
            <div className="flex items-center gap-2 p-4">
              <Eye className="w-5 h-5 text-white" />
              <h3 className="text-white m-0">Secure</h3>
            </div>
            <hr className=" flex justify-center mx-0 my-0 border-white/100" />
            <div className="flex-1 overflow-hidden mx-0 my-0 border-white/100">
              <img src={earsthImg} alt="Reduce FIR Time" className="w-full h-full object-cover" />
            </div>
          </Card>

        </CardSwap>
      </div>
    </div>
  );
};

export default App;
