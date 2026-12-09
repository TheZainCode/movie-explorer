import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import useDebounce from "../../../hooks/useDebounce";

function SearchBar({ onSearch }) {
    const [value, setValue] = useState("");
    
    const debouncedValue = useDebounce(value, 500);

    useEffect(() => {
        if (onSearch) {
            onSearch(debouncedValue);
        }
    }, [debouncedValue, onSearch]);

    return (
        <div className="relative w-full max-w-md mx-auto">
            <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            
            <input 
                type="search"
                aria-label="Search movies"
                onChange={(e) => setValue(e.target.value)} 
                value={value} 
                placeholder="Search movies..." 
                className="w-full bg-slate-900 text-white placeholder-slate-400 pl-10 pr-4 py-2.5 rounded-lg border border-slate-800 focus:outline-none focus:border-blue-600 transition text-sm"
            />
        </div>
    );
}

export default SearchBar;