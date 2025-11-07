import React from 'react';
import { ACTIVITIES_DATA } from '../constants';
import Card from './Card';
import AIIdeaGenerator from './AIIdeaGenerator';

const ActivitiesView: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6 text-white">Activities & Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {ACTIVITIES_DATA.map((activity) => (
          <Card key={activity.id}>
            <h3 className="text-xl font-bold mb-2 text-sky-400">{activity.title}</h3>
            <p className="text-slate-300">{activity.description}</p>
          </Card>
        ))}
      </div>
      
      <AIIdeaGenerator />
      
    </div>
  );
};

export default ActivitiesView;
