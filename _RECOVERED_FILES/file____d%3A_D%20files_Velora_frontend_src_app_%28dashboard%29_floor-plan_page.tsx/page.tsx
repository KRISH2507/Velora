'use client';

import React, { useState, useEffect } from 'react';
import FloorCanvas from '@/components/floor-plan/FloorCanvas';
import OccupancyOverview from '@/components/floor-plan/OccupancyOverview';
import AIInsightsPanel from '@/components/floor-plan/AIInsightsPanel';
import FloorFilters from '@/components/floor-plan/FloorFilters';
import api from '@/lib/api';

export default function FloorPlanPage() {
  const [tables, setTables] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeZone, setActiveZone] = useState('All');

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      setLoading(true);
      const res = await api.get('/tables');
      if (res.data.success) {
        setTables(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching tables:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateTableData = (updatedTable: any) => {
    setTables(prev => prev.map(t => t.id === updatedTable.id ? updatedTable : t));
  };

  const filteredTables = activeZone === 'All' ? tables : tables.filter(t => t.zone === activeZone);

  if (loading) return <div className="p-8 text-muted animate-pulse">Loading visual layout...</div>;

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-background animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      
      {/* Sidebar / Left Control Panel */}
      <div className="w-80 flex-shrink-0 border-r border-border bg-surface/50 flex flex-col p-6 space-y-6 overflow-y-auto hidden md:flex">
        <div>
          <h1 className="font-serif text-[32px] font-light text-cream leading-tight">Floor Plan</h1>
          <p className="text-[11px] text-muted tracking-[0.1em] uppercase mt-1">Live Operational View</p>
        </div>
        <OccupancyOverview tables={tables} />
        <AIInsightsPanel />
      </div>

      {/* Main Floor Plan Area */}
      <div className="flex-1 flex flex-col relative bg-surface border-x border-border shadow-inner overflow-hidden">
        <div className="absolute top-0 right-0 left-0 z-10 px-8 py-6 flex justify-between items-center pointer-events-none">
          <div className="pointer-events-auto">
            <FloorFilters activeZone={activeZone} onZoneChange={setActiveZone} />
          </div>
        </div>

        <div className="flex-1 w-full h-full relative p-8 pt-20">
          <FloorCanvas tables={filteredTables} onUpdate={updateTableData} refreshTables={fetchTables}/>
        </div>
      </div>

    </div>
  );
}

