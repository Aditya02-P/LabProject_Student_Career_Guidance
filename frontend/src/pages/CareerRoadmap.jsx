import { useState, useCallback } from 'react';
import { ReactFlow, Controls, Background, useNodesState, useEdgesState } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { aiAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import { SkeletonRoadmap } from '../components/UI/SkeletonLoader';
import { Map, Sparkles, Target, RefreshCw } from 'lucide-react';

const nodeStyles = {
    background: 'white',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    padding: '16px 24px',
    fontSize: '14px',
    fontWeight: '500',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    minWidth: '200px',
    textAlign: 'center',
};

export default function CareerRoadmap() {
    const [goal, setGoal] = useState('');
    const [loading, setLoading] = useState(false);
    const [generated, setGenerated] = useState(false);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const generateRoadmap = async () => {
        if (!goal.trim()) return;

        setLoading(true);
        setGenerated(false);

        try {
            const response = await aiAPI.generateCareerPath(goal);
            const roadmap = response.data.roadmap;

            // Apply custom styles to nodes
            const styledNodes = roadmap.nodes.map((node, index) => ({
                ...node,
                style: {
                    ...nodeStyles,
                    background: index === 0
                        ? 'linear-gradient(135deg, #2563eb 0%, #6366f1 100%)'
                        : index === roadmap.nodes.length - 1
                            ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                            : 'white',
                    color: index === 0 || index === roadmap.nodes.length - 1 ? 'white' : '#1e293b',
                    border: index === 0 || index === roadmap.nodes.length - 1 ? 'none' : '2px solid #e2e8f0',
                },
            }));

            // Style edges
            const styledEdges = roadmap.edges.map(edge => ({
                ...edge,
                style: { stroke: '#2563eb', strokeWidth: 2 },
                animated: true,
            }));

            setNodes(styledNodes);
            setEdges(styledEdges);
            setGenerated(true);
        } catch (error) {
            console.error('Failed to generate roadmap:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            generateRoadmap();
        }
    };

    return (
        <DashboardLayout>
            <div className="h-[calc(100vh-4rem)] flex flex-col animate-fade-in">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <Map className="w-5 h-5 text-white" />
                        </div>
                        Career Roadmap Generator
                    </h1>
                    <p className="text-slate-600 mt-2">Enter your dream role and let AI create a personalized career path for you.</p>
                </div>

                {/* Input Section */}
                <Card className="mb-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <Input
                                placeholder="Enter your dream role (e.g., DevOps Engineer, Data Scientist)"
                                value={goal}
                                onChange={(e) => setGoal(e.target.value)}
                                onKeyDown={handleKeyDown}
                                icon={Target}
                            />
                        </div>
                        <Button
                            onClick={generateRoadmap}
                            loading={loading}
                            disabled={!goal.trim()}
                            className="whitespace-nowrap"
                        >
                            {generated ? (
                                <>
                                    <RefreshCw className="w-4 h-4" />
                                    Regenerate
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-4 h-4" />
                                    Generate Roadmap
                                </>
                            )}
                        </Button>
                    </div>
                </Card>

                {/* Roadmap Display */}
                <div className="flex-1 card p-0 overflow-hidden">
                    {loading ? (
                        <SkeletonRoadmap className="h-full" />
                    ) : generated && nodes.length > 0 ? (
                        <ReactFlow
                            nodes={nodes}
                            edges={edges}
                            onNodesChange={onNodesChange}
                            onEdgesChange={onEdgesChange}
                            fitView
                            fitViewOptions={{ padding: 0.5 }}
                            attributionPosition="bottom-left"
                        >
                            <Background color="#e2e8f0" gap={20} />
                            <Controls
                                showInteractive={false}
                                style={{
                                    background: 'white',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                                }}
                            />
                        </ReactFlow>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8">
                            <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                                <Map className="w-10 h-10 text-slate-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">No Roadmap Generated Yet</h3>
                            <p className="text-slate-600 max-w-md">
                                Enter your dream career role above and click "Generate Roadmap" to get a personalized step-by-step path powered by AI.
                            </p>
                        </div>
                    )}
                </div>

                {/* Legend */}
                {generated && (
                    <div className="mt-4 flex items-center justify-center gap-6 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded bg-gradient-to-r from-blue-500 to-indigo-500" />
                            <span>Start</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded border-2 border-slate-200 bg-white" />
                            <span>Step</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded bg-gradient-to-r from-emerald-500 to-teal-500" />
                            <span>Goal</span>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
