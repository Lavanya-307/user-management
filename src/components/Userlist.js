import React, { useState } from "react";
import { Grid, Card, CardContent, Typography, IconButton, Box } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import UserDetail from './UserDetail';

function UserList({users,deleteUser}){
    const [selectedUser, setSelectedUser] = useState(null);
    const [detailOpen, setDetailOpen] = useState(false);

    const handleCardClick = (user) => {
        setSelectedUser(user);
        setDetailOpen(true);
    };

    const handleCloseDetail = () => {
        setDetailOpen(false);
        setSelectedUser(null);
    };
    return(
        <>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Grid container spacing={3} maxWidth="lg">
                    {users.map((user)=>(
                        <Grid item xs={12} sm={6} md={4} key={user.id}>
                            <Card 
                                sx={{ 
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    backgroundColor: '#e3f2fd',
                                    color: '#1565c0',
                                    cursor: 'pointer',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: 6,
                                        backgroundColor: '#bbdefb'
                                    }
                                }}
                                onClick={() => handleCardClick(user)}
                            >
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography variant="h6" component="h3" gutterBottom>
                                        {user.name}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'rgba(21, 101, 192, 0.8)' }} gutterBottom>
                                        {user.email}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'rgba(21, 101, 192, 0.8)' }}>
                                        {user.address?.city}
                                    </Typography>
                                </CardContent>
                                <Box sx={{ p: 2, pt: 0 }}>
                                    <IconButton 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            deleteUser(user.id);
                                        }}
                                        color="error"
                                        size="small"
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
            <UserDetail 
                user={selectedUser} 
                open={detailOpen} 
                onClose={handleCloseDetail} 
            />
        </>
    )
};

export default UserList;