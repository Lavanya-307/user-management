import React from "react";
import { TextField, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

function SearchBar({search,setSearch})
{
    return(
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 1 }}>
            <TextField
                placeholder="Search user..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                InputProps={{
                    startAdornment: <SearchIcon sx={{ mr: 0.5, color: 'text.secondary' }} />,
                }}
                variant="outlined"
                size="small"
                sx={{ maxWidth: 300 }}
            />
        </Box>
    )
}

export default SearchBar;