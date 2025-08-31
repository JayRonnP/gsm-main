
import Dashboard from './modules/Dashboard/DashboardOverview'; // Import Dashboard component
import UploadIncident from './modules/Irr/Irr-Upload'; // Import Upload Incident component

import Rdt from './modules/Rgd/RgdTracker'; // Import Relief Distribution Tracker component
import ICT from './modules/Irr/Irr-Ict'; // Import ICT component
import EIF from './modules/Irr/Irr-EIF'; // Import EIF component
import TDS from './modules/CoordinationTool/TDS'; // Import Training & Drill Scheduling component
import ToolR from './modules/CoordinationTool/ToolR'; // Import Resource Inventory Management component
import Drrm from './modules/CoordinationTool/Drrm'; // Import DRRM Plans component
import Usage from './modules/Wsdr/Usage'; // Import WSDR Usage component
import Maintenance from './modules/Wsdr/Maintenance'; // Import WSDR Maintenance component
import InteractiveMap from './modules/HES/Map'; // Import HES Map component
import EvacCenters from './modules/HES/Reports'; // Import HES Reports component
import Reliefbenefiecary from './modules/Rgd/reliefBene'; // Import Relief Beneficiary component
import RgdInventory from './modules/Rgd/rgdInventory'; // Import Relief Inventory component
import History from './modules/Historyandarchives/History';
import Archives from './modules/Historyandarchives/Archives';

function ContentRenderer({ activeItem }) {
    switch (activeItem) {
        case 'dashboard':
            return <div><Dashboard /></div>;
        case 'settings':
            return <div>Settings Content</div>;
        
        // Relief Good and Distribution (RGD) cases
    
        case 'rgd-Beneficiery':
            return <div><Reliefbenefiecary /></div>;
        case 'rgd-rdt':
            return <div><Rdt/></div>;
        case 'rgd-inventory':
            return <div><RgdInventory/></div>;
        
        // Incident Reporting and Response (IRR) cases
        case 'Irr-UI':
            return <div><UploadIncident /></div>;
        case 'Irr-ICT':
            return <div><ICT /></div>;
        case 'Irr-Eif':
            return <div><EIF/></div>;
        
        // Barangay DRRM Coordination Tool cases
        case 'Tool-Training':
            return <div><TDS /></div>;
        case 'Tool-Resource':
            return <div><ToolR /></div>;
        case 'Tool-Plans':
            return <div><Drrm /></div>;
        
        // Disaster Early Warning System (WSDR) cases
    
        case 'wsdr-usage':
            return <div><Usage /></div>;
        case 'wsdr-maintenance':
            return <div><Maintenance /></div>;
        
        // Hazard & Evacuation System (HES) cases
        case 'HES-hazardEvacSystem':
            return <div><HazardEvacSystem /></div>;
        case 'HES-Map':
            return <div><InteractiveMap /></div>;
        case 'HES-evacCenter':
            return <div><EvacCenters /></div>;

         // History and Archives cases   
        case 'History':
            return <div><History /></div>;
        case 'Archives':
            return <div><Archives /></div>;
        


        
        default:
            return <div><Dashboard /></div>;
    }
}

export default ContentRenderer;
