import React,{useState} from "react";
import { TextField, Button, Box, Paper, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

function UserForm({addUser}){
    const[form,setForm]=useState({
        name:"",
        email:"",
        city:""
    })
    const handleSubmit=(e)=>{
        e.preventDefault();

        const newUser={
            name:form.name,
            email:form.email,
            address:{city:form.city}
        };
        addUser(newUser);

        setForm({name:"",email:"",city:""});
    };

    return(
        <Paper sx={{ p: 1, elevation: 2}}>
            <Typography 
                variant="h6" 
                component="h2" 
                gutterBottom 
                align="center"
                sx={{
                    background: 'linear-gradient(45deg, #FF6B6B 30%, #4ECDC4 90%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontWeight: 'bold',
                    fontSize: '1.5rem'
                }}
            >
                Add New User
            </Typography>
            <Box 
                component="form" 
                onSubmit={handleSubmit}
                sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, alignItems: 'center' }}
            >
                <TextField
                    label="Name"
                    variant="outlined"
                    size="small"
                    value={form.name}
                    onChange={(e)=>setForm({...form,name:e.target.value})}
                    required
                    sx={{ maxWidth: 300 }}
                />
                <TextField
                    label="Email"
                    type="email"
                    variant="outlined"
                    size="small"
                    value={form.email}
                    onChange={(e)=>setForm({...form,email:e.target.value})}
                    required
                    sx={{ maxWidth: 300 }}
                />
                <TextField
                    label="City"
                    variant="outlined"
                    size="small"
                    value={form.city}
                    onChange={(e)=>setForm({...form,city:e.target.value})}
                    required
                    sx={{ maxWidth: 300 }}
                />

                <Button 
                    type="submit" 
                    variant="contained" 
                    startIcon={<AddIcon />}
                    sx={{ alignSelf: 'center' }}
                >
                    Add User
                </Button>
            </Box>
        </Paper>
    )
}

export default UserForm