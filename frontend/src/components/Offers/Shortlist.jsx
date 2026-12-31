import SectionBanner from './SectionBanner.jsx';
import '../../shortlist.css';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {paths} from '../../app/paths.js';
import {SelectionPanel} from './SelectionPanel.jsx';
import ProductResults from './ProductResults.jsx';
import Icon from '../UI/Icon.jsx';

function EmptyShortlist() {
    return (
        <div className="empty-shortlist">
            <Icon name="heart" size={38}/>
            <h2>Your shortlist is empty</h2>
            <p>Save offers as you browse to compare them here.</p>
            <Link className="cta" to={paths.current}>
                Explore current offers
            </Link>
        </div>
    );
}

function ShortlistControls({view, onChange, onClear}) {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <div className="view-toggle" role="group" aria-label="Shortlist layout">
                <button aria-pressed={view === 'compare'} onClick={() => onChange('compare')}>
                    <Icon name="list" size={18}/>
                    Compare
                </button>
                <button aria-pressed={view === 'grid'} onClick={() => onChange('grid')}>
                    <Icon name="grid" size={18}/>
                    Grid
                </button>
            </div>
            <button className="shortlist-action" onClick={onClear}>
                Clear shortlist
            </button>
        </div>
    );
}

export default function Shortlist({selection}) {
    const [view, setView] = useState('compare');
    const count = selection.items.length;
    return (
        <section className="shortlist">
            <SectionBanner
                eyebrow="YOUR SHOPPING PLAN"
                title="My shortlist"
                count={count}
                actions={
                    count > 0 && (
                        <ShortlistControls view={view} onChange={setView} onClear={selection.clear}/>
                    )
                }
            >
                {count > 0 &&
                    'Prices shown are from when you saved each offer. Check pack sizes and offer conditions before buying.'}
            </SectionBanner>
            {!count && <EmptyShortlist/>}
            {count > 0 && view === 'compare' && <SelectionPanel selection={selection}/>}
            {count > 0 && view === 'grid' && (
                <ProductResults offers={selection.items} selection={selection}/>
            )}
        </section>
    );
}
