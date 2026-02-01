'use client';

// ===========================================
// EZRA PORTAL - Ezra Exponential (Coming Soon)
// ===========================================

import React from 'react';
import Link from 'next/link';
import {
  Rocket,
  TrendingUp,
  Target,
  BarChart3,
  Bell,
  ArrowRight,
  Check,
  Zap,
  DollarSign,
  Users,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ExponentialPage() {
  const features = [
    'Marketing campaign ROI analysis',
    'Customer acquisition cost tracking',
    'Revenue per marketing dollar',
    'Growth opportunity scoring',
    'Competitor benchmarking',
    'Expansion recommendations',
  ];

  const useCases = [
    {
      icon: DollarSign,
      title: 'Marketing ROI',
      description: 'Track which marketing channels drive the most revenue per dollar spent.',
    },
    {
      icon: Users,
      title: 'Customer Acquisition',
      description: 'Understand your CAC and LTV metrics across locations and campaigns.',
    },
    {
      icon: Target,
      title: 'Growth Opportunities',
      description: 'AI-identified opportunities for expansion and optimization.',
    },
    {
      icon: BarChart3,
      title: 'Competitive Analysis',
      description: 'Benchmark your performance against industry standards.',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
            <Rocket className="w-6 h-6 text-orange-400" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-surface-900 dark:text-surface-100">
                Ezra Exponential
              </h1>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-surface-100 dark:bg-surface-800 text-surface-500">
                Coming Soon
              </span>
            </div>
            <p className="text-surface-500 dark:text-surface-400">
              Growth acceleration engine for your franchise
            </p>
          </div>
        </div>
        <Button variant="secondary" size="sm" leftIcon={<Bell className="w-4 h-4" />}>
          Notify Me
        </Button>
      </div>

      {/* Coming Soon Card */}
      <Card className="bg-gradient-to-br from-orange-500/5 to-orange-500/10 border-orange-500/20">
        <div className="text-center py-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-orange-500/10 flex items-center justify-center">
            <Rocket className="w-10 h-10 text-orange-400" />
          </div>
          <h2 className="text-2xl font-semibold text-surface-900 dark:text-surface-100 mb-4">
            Coming Soon
          </h2>
          <p className="text-surface-500 dark:text-surface-400 max-w-xl mx-auto mb-8">
            Ezra Exponential is our growth acceleration engine. It combines your sales data,
            marketing spend, and market intelligence to identify opportunities for accelerated
            growth across your franchise.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/contact">
              <Button rightIcon={<ArrowRight className="w-4 h-4" />}>
                Request Early Access
              </Button>
            </Link>
            <Link href="/bots">
              <Button variant="secondary">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Use Cases */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {useCases.map((useCase) => {
          const Icon = useCase.icon;
          return (
            <Card key={useCase.title}>
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
                {useCase.title}
              </h3>
              <p className="text-sm text-surface-500">{useCase.description}</p>
            </Card>
          );
        })}
      </div>

      {/* Feature Preview */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-heading-sm text-surface-900 dark:text-surface-100 mb-4">
            Planned Features
          </h3>
          <div className="space-y-3">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-surface-600 dark:text-surface-400">
                <Check className="w-5 h-5 text-orange-400" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-heading-sm text-surface-900 dark:text-surface-100 mb-4">
            Why Ezra Exponential?
          </h3>
          <div className="space-y-4 text-surface-600 dark:text-surface-400">
            <p>
              Most franchise operators know they should be tracking marketing ROI, but
              lack the tools to connect marketing spend directly to revenue outcomes.
            </p>
            <p>
              Ezra Exponential bridges this gap by combining your Ezra Sales data with
              marketing spend data to provide clear attribution and ROI metrics.
            </p>
            <p>
              Our AI analyzes patterns across your locations to identify which markets,
              campaigns, and strategies drive the highest returns.
            </p>
          </div>
        </Card>
      </div>

      {/* Vision Section */}
      <Card className="bg-surface-900 border-surface-800">
        <div className="flex items-start gap-6">
          <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
            <Zap className="w-7 h-7 text-orange-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              The Ezra Vision
            </h3>
            <p className="text-surface-400 mb-4">
              Ezra Exponential represents the culmination of our platform vision: a complete
              operational intelligence suite that not only helps you understand your current
              performance (Sales), protect against losses (LP), and optimize labor (Scheduling),
              but actively identifies and prioritizes growth opportunities.
            </p>
            <p className="text-surface-400">
              By combining data from all Ezra bots with external market intelligence, Exponential
              will provide actionable recommendations for where and how to invest for maximum growth.
            </p>
          </div>
        </div>
      </Card>

      {/* CTA */}
      <Card className="text-center py-8">
        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-2">
          Interested in shaping Ezra Exponential?
        </h3>
        <p className="text-surface-500 mb-6">
          We're looking for design partners to help define the features and workflows.
        </p>
        <Link href="/contact">
          <Button>
            Become a Design Partner
          </Button>
        </Link>
      </Card>
    </div>
  );
}
