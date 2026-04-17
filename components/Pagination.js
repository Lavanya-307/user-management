import React from "react";
import { Box, Button, Typography } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

function Pagination({total,perPage,currentPage,setCurrentPage}){
    const totalPages=Math.ceil(total/perPage);

    return(
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button 
                    variant="outlined"
                    disabled={currentPage===1}
                    onClick={()=>setCurrentPage(currentPage-1)}
                    startIcon={<NavigateBeforeIcon />}
                >
                    Previous
                </Button>

                <Typography variant="body2" sx={{ minWidth: 80, textAlign: 'center' }}>
                    Page {currentPage} of {totalPages}
                </Typography>

                <Button 
                    variant="outlined"
                    disabled={currentPage===totalPages}
                    onClick={()=>setCurrentPage(currentPage+1)}
                    endIcon={<NavigateNextIcon />}
                >
                    Next
                </Button>
            </Box>
        </Box>
    )
}

export default Pagination;