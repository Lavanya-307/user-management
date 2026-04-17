import React,{useEffect,useState} from "react";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Container, Typography, Box, CircularProgress } from '@mui/material';
import UserList from "./components/Userlist";
import UserForm from "./components/Userform";
import SearchBar from "./components/Searchbar";
import Pagination from "./components/Pagination";

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    h2: {
      fontWeight: 600,
    },
  },
});

function App() {
  const [users,setUsers]=useState([]);
  const [loading,setLoading]=useState(false);
  const [search,setSearch]=useState("");
  const[currentPage,setCurrentPage]=useState(1);

  const usersperPage=3;

  useEffect(()=>{
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res)=>res.json())
      .then((data)=>{
        setUsers(data);
        setLoading(false);
      })
      .catch(()=>setLoading(false))
     },[]);


     const  addUser=(newUser)=>{
      fetch("https://jsonplaceholder.typicode.com/users",{
        method:"POST",
        body:JSON.stringify(newUser),
        headers:{"Content-Type":"application/json"}
      })
      .then((res)=>res.json())
      .then((data)=>{
        // setusers([...users,data]);
        const userWithId = {
        ...data,
        id: Date.now() // ✅ generate unique id
      };

      setUsers((prev) => [...prev, userWithId]);
    });
};
  

     const deleteUser=(id)=>{
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method:"DELETE"
      })
      .then(()=>{
      setUsers(users.filter((u)=>u.id!==id));
      });
     };

     const filteredUsers=users.filter((user)=>
    user.name.toLowerCase().includes(search.toLowerCase())
    );


    const indexLast=currentPage*usersperPage;
    const indexFirst=indexLast-usersperPage;
    const currentUsers=filteredUsers.slice(indexFirst,indexLast);
  
    return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg">
        <Box sx={{ py: 2 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            align="center"
            sx={{
              background: 'linear-gradient(45deg, #9c27b0 30%, #ff9800 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 'bold',
              fontSize: '2.5rem'
            }}
          >
            User Management
          </Typography>

          <Box sx={{ mb: 2 }}>
            <SearchBar search={search} setSearch={setSearch} />
          </Box>

          <Box sx={{ mb: 2 }}>
            <UserForm addUser={addUser} />
          </Box>

          <Box sx={{ mb: 2, minHeight: 150 }}>
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" minHeight={150}>
                <CircularProgress />
              </Box>
            ) : (
              <UserList users={currentUsers} deleteUser={deleteUser} />
            )}
          </Box>

          <Box display="flex" justifyContent="center">
            <Pagination 
              total={filteredUsers.length}
              perPage={usersperPage}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            /> 
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
