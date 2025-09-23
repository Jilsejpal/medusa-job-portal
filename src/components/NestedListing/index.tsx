'use client'

import type React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dot } from 'lucide-react'
import { useState } from 'react'
import { ArrowLongRight } from '@medusajs/icons'

type Props = {
  nestedList: string | undefined
  variant?: 'expertise' | 'benefits'
}

// Helper: split the raw string into rows of levels
const parseRows = (raw: string) =>
  raw
    .split('||')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((row) => row.split('<').map((p) => p.trim()))

// Helper: build a tree so that common ancestors merge
const buildTree = (rows: string[][]) => {
  const root: { label: string; children: any[]; isLeaf?: boolean }[] = []

  rows.forEach((levels) => {
    let siblings = root
    levels.forEach((label, index) => {
      let node = siblings.find((n) => n.label === label)
      if (!node) {
        node = {
          label,
          children: [],
          isLeaf: index === levels.length - 1, // Mark as leaf if it's the last level
        }
        siblings.push(node)
      }
      siblings = node.children
    })
  })

  return root
}

// Enhanced recursive renderer with modern design
const NestedExpertiseList: React.FC<{
  nodes: any[]
  level?: number
  expandedItems: Set<string>
  toggleExpanded: (path: string) => void
  pathPrefix?: string
  variant?: 'expertise' | 'benefits'
}> = ({
  nodes,
  level = 0,
  expandedItems,
  toggleExpanded,
  pathPrefix = '',
  variant = 'expertise',
}) => {
  return (
    <div className={`space-y-2 ${level > 0 ? 'sm:ml-8 ml-4 pl-2 border-l-2 border-gray2' : ''}`}>
      {nodes.map((node, index) => {
        const currentPath = `${pathPrefix}/${node.label}`
        const isExpanded = expandedItems.has(currentPath)
        const hasChildren = node.children.length > 0
        const isLeaf = node.isLeaf || !hasChildren

        return (
          <div key={index} className="group">
            <div
              className={`
                flex items-start sm:items-center gap-3 p-3 rounded-3xl transition-all duration-200 cursor-pointer
                ${level === 0 ? 'bg-primary/10 border border-primary/30 shadow-sm' : ''}
                ${isLeaf ? 'bg-primary/10 border border-primary/30' : ''}
              `}
              onClick={() => hasChildren && toggleExpanded(currentPath)}
            >
              {/* Expand/Collapse Icon for Parents */}
              {hasChildren && (
                <ArrowLongRight
                  className={`w-4 h-4 text-gray2 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                />
              )}

              {/* Green Dot for Selected/Leaf Items */}
              {isLeaf && (
                <div className="relative">
                  <Dot className="w-6 h-6 text-backgroundTheme" />
                  <div className="absolute inset-0 w-6 h-6 flex items-center justify-center">
                    <div className="w-2 h-2 bg-backgroundTheme rounded-full animate-pulse" />
                  </div>
                </div>
              )}

              {/* Spacing for items without icons */}
              {!hasChildren && !isLeaf && <div className="w-4" />}

              {/* Label */}
              <span
                className={`
                flex-1 font-medium transition-colors duration-200
                ${level === 0 ? 'text-sm sm:text-lg text-gray1' : 'text-sm sm:text-base text-gray2'}
                ${isLeaf ? 'text-backgroundTheme font-semibold' : ''}
                group-hover:text-gray1
              `}
              >
                {node.label}
              </span>

              {/* Badge for leaf items */}
              {isLeaf && (
                <Badge
                  variant="secondary"
                  className="bg-primary/20 text-backgroundTheme hover:bg-primary/30 border-primary/30 hidden sm:block"
                >
                  {variant === 'expertise' ? 'Expertise' : 'Benefit'}
                </Badge>
              )}

              {/* Count badge for parent items */}
              {hasChildren && (
                <Badge variant="outline" className="text-xs border-gray3/30 text-gray2">
                  {
                    node.children.filter(
                      (child: any) => child.isLeaf || child.children.length === 0,
                    ).length
                  }
                </Badge>
              )}
            </div>

            {/* Children */}
            {hasChildren && isExpanded && (
              <div className="mt-2 animate-in slide-in-from-top-2 duration-200">
                <NestedExpertiseList
                  nodes={node.children}
                  level={level + 1}
                  expandedItems={expandedItems}
                  toggleExpanded={toggleExpanded}
                  pathPrefix={currentPath}
                  variant={variant}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function NestedListing({ nestedList, variant }: Props) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  const toggleExpanded = (path: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(path)) {
      newExpanded.delete(path)
    } else {
      newExpanded.add(path)
    }
    setExpandedItems(newExpanded)
  }

  const expertiseTree = typeof nestedList === 'string' ? buildTree(parseRows(nestedList)) : []

  const totalExpertiseCount = expertiseTree.reduce((count, node) => {
    const countLeaves = (n: any): number => {
      if (n.isLeaf || n.children.length === 0) return 1
      return n.children.reduce((sum: number, child: any) => sum + countLeaves(child), 0)
    }
    return count + countLeaves(node)
  }, 0)

  const title = variant === 'expertise' ? 'Areas of Expertise' : 'Benefits & Perks'
  const summary =
    variant === 'expertise'
      ? 'Comprehensive range of professional services and project capabilities'
      : 'Enjoy a range of benefits designed to support your personal and professional growth, including flexible work arrangements, ongoing training opportunities, and a collaborative, innovation-driven environment.'

  return (
    <Card className="w-full shadow-lg bg-gray3 border border-gray3/20 rounded-3xl">
      <CardHeader className="bg-backgroundTheme text-white p-6 rounded-t-3xl">
        <div className="flex items-center justify-between">
          <h2 className="text-heading4 font-semibold">{title}</h2>
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
            {totalExpertiseCount} {variant === 'expertise' ? 'Specializations' : 'Benefits'}
          </Badge>
        </div>
        <p className="text-white/90 mt-2 text-xl">{summary}</p>
      </CardHeader>

      <CardContent className="p-6">
        {expertiseTree.length > 0 ? (
          <div className="space-y-4">
            <NestedExpertiseList
              nodes={expertiseTree}
              expandedItems={expandedItems}
              toggleExpanded={toggleExpanded}
              variant={variant!}
            />
            <div className="flex items-center gap-4 text-sm text-gray2 justify-end">
              <div className="flex items-center gap-2">
                <ArrowLongRight className="w-4 h-4" />
                <span>Expandable Categories</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-backgroundTheme rounded-full" />
                <span>Active {variant === 'expertise' ? 'Expertise' : 'Benefits'}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray3/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Dot className="w-8 h-8 text-gray3" />
            </div>
            <p className="text-gray2 text-lg">
              No {variant === 'expertise' ? 'Expertise' : 'Benefit'} data available
            </p>
            <p className="text-gray3 text-sm mt-2">
              {variant === 'expertise'
                ? 'Add your areas of expertise to showcase your professional capabilities'
                : 'Contact to company for query about benefits.'}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
