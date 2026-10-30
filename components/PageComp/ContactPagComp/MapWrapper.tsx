"use client"

import dynamic from 'next/dynamic';

export const MapWrapper = dynamic(() => import('@/components/PageComp/ContactPagComp/MapLeaf'), { ssr: false });