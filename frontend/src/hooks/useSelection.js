import {useState} from 'react';

const key = 'goodbasket-selection-v2';
export default function useSelection() {
    const [items, setItems] = useState(() => {
        try {
            const data = JSON.parse(localStorage.getItem(key));
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    });

    function update(next) {
        setItems(next);
        try {
            localStorage.setItem(key, JSON.stringify(next));
        } catch {
            /* session still works */
        }
    }

    function toggle(offer) {
        const exists = items.some((item) => String(item.id) === String(offer.id));
        update(
            exists
                ? items.filter((item) => String(item.id) !== String(offer.id))
                : [...items, offer],
        );
    }

    return {items, toggle, clear: () => update([])};
}
