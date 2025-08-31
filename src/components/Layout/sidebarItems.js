// Sidebar items configuration for Sidebar.jsx
import { LayoutDashboard, Landmark, TreeDeciduous, Building, Settings, Droplets, CandlestickChart } from 'lucide-react';

const sidebarItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    {
        id: 'rgd', icon: Landmark, label: 'Relief Good and Distribution',
        subItems: [
          
            { id: 'rgd-Beneficiery', label: 'Relief Beneficiery' },
            { id: 'rgd-rdt', label: 'Relief distribution tracker' },
            { id: 'rgd-inventory', label: 'Relief Inventory' }
        ]
    },
    {
        id: 'Irr', icon: TreeDeciduous, label: 'Incident Reporting and Responselog',
        subItems: [
            { id: 'Irr-UI', label: 'Upload incident' },
            { id: 'Irr-ICT', label: 'Incident Classification Tool' },
            { id: 'Irr-Eif', label: 'EIf' }
        ]
    },
    {
        id: 'Tool', icon: Building, label: 'Barangay DRRM Coordination Tool',
        subItems: [
            { id: 'Tool-Training', label: 'Training & Drill Scheduling' },
            { id: 'Tool-Resource', label: 'Resource Inventory Management' },
            { id: 'Tool-Plans', label: 'Barangay-Level DRRM Plans' }
        ]
    },
    {
        id: 'Earlywarning', icon: Droplets, label: 'Disaster Early Warning System',
        subItems: [
        
            { id: 'wsdr-usage', label: 'Usage' },
            { id: 'wsdr-maintenance', label: 'Maintenance' }
        ]
    },
    {
        id: 'HES', icon: CandlestickChart, label: 'Hazard & Evacuation system',
        subItems: [
            { id: 'HES-Map', label: 'Hazard Map' },
            { id: 'HES-evacCenter', label: 'Evacuation Centers' }
        ]
    },

    {
        id: 'History and archives', icon: CandlestickChart, label: "History & Archives",
        subItems: [
            { id: 'History', label: 'History' },
            { id: 'Archives', label: 'Archives' }
        ]
    },

    { id: 'settings', icon: Settings, label: 'Settings' }
];

export default sidebarItems;
