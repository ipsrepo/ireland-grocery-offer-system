import AppLayout from '../layouts/AppLayout.jsx';
import useSelection from '../hooks/useSelection.js';
import AppRoutes from './AppRoutes.jsx';

export default function App() {
    const selection = useSelection();
    return (
        <AppLayout count={selection.items.length}>
            <AppRoutes selection={selection}/>
        </AppLayout>
    );
}
