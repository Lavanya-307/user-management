import React from 'react';
import { 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions, 
    Button, 
    Typography, 
    Box,
    Avatar,
    Chip
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LocationCityIcon from '@mui/icons-material/LocationCity';
// import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
// import LanguageIcon from '@mui/icons-material/Language';

function UserDetail({ user, open, onClose }) {
    if (!user) return null;

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle>
                <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ bgcolor: '#1976d2' }}>
                        <PersonIcon />
                    </Avatar>
                    <Typography variant="h6" component="h2">
                        User Details
                    </Typography>
                </Box>
            </DialogTitle>
            
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {/* Basic Information */}
                    <Box>
                        <Typography variant="h6" color="primary" gutterBottom>
                            Basic Information
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box display="flex" alignItems="center" gap={2}>
                                <PersonIcon color="action" />
                                <Typography variant="body1">
                                    <strong>Name:</strong> {user.name}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" gap={2}>
                                <EmailIcon color="action" />
                                <Typography variant="body1">
                                    <strong>Email:</strong> {user.email}
                                </Typography>
                            </Box>
                            {/* <Box display="flex" alignItems="center" gap={2}>
                                <PhoneIcon color="action" />
                                <Typography variant="body1">
                                    <strong>Phone:</strong> {user.phone || 'Not available'}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" gap={2}>
                                <LanguageIcon color="action" />
                                <Typography variant="body1">
                                    <strong>Website:</strong> {user.website || 'Not available'}
                                </Typography>
                            </Box> */}
                        </Box>
                    </Box>

                    {/* Address Information */}
                    <Box>
                        <Typography variant="h6" color="primary" gutterBottom>
                            Address Information
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box display="flex" alignItems="center" gap={2}>
                                <LocationCityIcon color="action" />
                                <Typography variant="body1">
                                    <strong>City:</strong> {user.address?.city || 'Not available'}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" gap={2}>
                                <Typography variant="body1">
                                    <strong>Street:</strong> {user.address?.street || 'Not available'}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" gap={2}>
                                <Typography variant="body1">
                                    <strong>Suite:</strong> {user.address?.suite || 'Not available'}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" gap={2}>
                                <Typography variant="body1">
                                    <strong>Zipcode:</strong> {user.address?.zipcode || 'Not available'}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    {/* Company Information */}
                    <Box>
                        <Typography variant="h6" color="primary" gutterBottom>
                            Company Information
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box display="flex" alignItems="center" gap={2}>
                                <BusinessIcon color="action" />
                                <Typography variant="body1">
                                    <strong>Company:</strong> {user.company?.name || 'Not available'}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" gap={2}>
                                <Typography variant="body1">
                                    <strong>Catch Phrase:</strong> {user.company?.catchPhrase || 'Not available'}
                                </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" gap={2}>
                                <Typography variant="body1">
                                    <strong>BS:</strong> {user.company?.bs || 'Not available'}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    {/* User ID */}
                    <Box>
                        <Chip 
                            label={`ID: ${user.id}`} 
                            color="primary" 
                            variant="outlined" 
                            size="small"
                        />
                    </Box>
                </Box>
            </DialogContent>
            
            <DialogActions>
                <Button onClick={onClose} variant="contained">
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default UserDetail;
