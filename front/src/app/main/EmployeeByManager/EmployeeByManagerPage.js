import React, { useEffect, useState } from 'react';
import {
  Paper, Box, Typography, TextField, InputAdornment,
  CircularProgress, Alert, Table, TableHead, TableRow,
  TableCell, TableBody, TableContainer, TablePagination, IconButton, Button
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const EmployeeListPage = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [error, setError] = useState(null);
  const [userRole, setUserRole] = useState('');
  const [managerId, setManagerId] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL;
  const token = localStorage.getItem('accessToken')?.replace(/"/g, '') || '';

  // Retrieve user role and manager ID from localStorage
  useEffect(() => {
    let raw = {};
    try {
      raw = JSON.parse(localStorage.getItem('user')) || {};
    } catch (err) {
      console.error('Error parsing user from localStorage:', err);
    }
    const role = raw.user?.role || '';
    const id = raw.user?.id || null; // Assuming user ID is stored in localStorage
    setUserRole(role);
    setManagerId(id);
  }, []);

  // Fetch employees based on the user's role
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      let res;
      if (userRole === 'ADMIN' || userRole === 'RH') {
        // Fetch all employees for ADMIN or RH
        res = await axios.get(`${API_URL}/employee/all-employees`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } else if (userRole === 'MANAGER' && managerId) {
        // Fetch employees by manager for MANAGER
        res = await axios.get(`${API_URL}/employee/by-manager/${managerId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } else {
        throw new Error('Unauthorized role or missing manager ID');
      }
      setEmployees(res.data);
    } catch (err) {
      setError(err.response?.status === 403 ? 'Unauthorized access' : 'Error loading employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userRole && (userRole !== 'MANAGER' || (userRole === 'MANAGER' && managerId))) {
      fetchEmployees();
    } else if (userRole === 'MANAGER' && !managerId) {
      setError('Missing manager ID');
      setLoading(false);
    }
  }, [userRole, managerId]);

  const handleviewprofile = async (id) => {
     navigate(`/employee-profile/${id}`);
  };

  const handleViewImputations = (userId) => {
    navigate(`/imputations/valid/${userId}`);
  };

  const handleemployeelist = () => {
    // Assuming this navigates to the employee list (already on this page)
    // If it has a different purpose, please clarify
    navigate('/employees');
  };

  const filteredList = employees.filter((emp) =>
    `${emp.firstname} ${emp.lastname}`.toLowerCase().includes(search.toLowerCase()) ||
    emp.professionalEmail?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Paper elevation={0} sx={{ backgroundColor: 'transparent', px: 10, py: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          {userRole === 'MANAGER' ? 'Employees by Manager' : 'All Employees'}
        </Typography>
        {(userRole === 'MANAGER' || userRole === 'ADMIN' || userRole === 'RH') && (
          <Button
            variant="contained"
            onClick={handleemployeelist}
            size="small"
          >
            Employee List
          </Button>
        )}
      </Box>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <TextField
          placeholder="Search employee"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="primary" />
              </InputAdornment>
            ),
          }}
          sx={{ width: 300 }}
        />
      </Box>

      {error && <Alert severity="error">{error}</Alert>}
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress size={60} />
        </Box>
      ) : filteredList.length === 0 ? (
        <Typography align="center">No employees found.</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>#</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Job Title</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredList
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                      <TableCell>{`${item.firstname} ${item.lastname}`}</TableCell>
                      <TableCell>{item.professionalEmail}</TableCell>
                      <TableCell>{item.jobTitle}</TableCell>
                     
                      <TableCell>
                        <IconButton
                          color="primary"
                          onClick={() => handleViewImputations(item.id)}
                        > <CheckCircleIcon />
                          
                        </IconButton>
                        <IconButton
                          color="primary"
                          onClick={() => handleviewprofile(item.id)}
                        >
                          <VisibilityIcon />
                        </IconButton>
                       
                        
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredList.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            labelRowsPerPage="Rows per page"
            labelDisplayedRows={({ from, to, count }) => `${from}–${to} of ${count}`}
          />
        </>
      )}
    </Paper>
  );
};

export default EmployeeListPage;