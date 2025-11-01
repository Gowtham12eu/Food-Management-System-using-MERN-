import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Search = () => {
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    const searchHandler = () => {
        navigate('/search?keyword=' + keyword);
    }

    return (
        <>
            <input
                className="in"
                placeholder="Enter Food Name"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        searchHandler();
                    }
                }}
            />
            <i className="fa-solid fa-magnifying-glass" onClick={searchHandler}></i>
            
        </>
    )
}
