import {Link, NavLink} from 'react-router-dom';
import {paths} from '../../app/paths.js';
import Icon from '../UI/Icon.jsx';

const links = [
    ['best', 'spark', 'Find Best Deals'],
    ['current', 'basket', 'Current Offers'],
    ['hot', 'flame', 'Hot Offers'],
    ['shortlist', 'heart', 'My Shortlist'],
];
export default function Navbar({count}) {
    return (
        <header className="site-header">
            <div className="brand-row">
                <Link to={paths.current} className="brand" aria-label="GoodBasket home">
          <span className="brand-mark">
            <Icon name="basket" size={26}/>
          </span>
                    <span>
            goodbasket<span className="brand-dot">.</span>
            <small>SHOP SMARTER IN IRELAND</small>
          </span>
                </Link>
                <span className="location-label">
          <Icon name="pin" size={17}/> Ireland
        </span>
            </div>
            <nav className="main-nav" aria-label="Main navigation">
                {links.map(([id, icon, label]) => (
                    <NavLink key={id} to={paths[id]} end>
                        <Icon name={icon} size={19}/>
                        <span>{label}</span>
                        {id === 'shortlist' && <span className="nav-count">{count}</span>}
                    </NavLink>
                ))}
            </nav>
        </header>
    );
}
