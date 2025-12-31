import { useState, useEffect } from 'react';

// material-ui
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';

// project imports
import MainCard from 'components/MainCard';
import { forestAreasAPI, landOwnersAPI } from 'services/api';
import { useAuth } from 'contexts/AuthContext';

// assets
import EditOutlined from '@ant-design/icons/EditOutlined';
import DeleteOutlined from '@ant-design/icons/DeleteOutlined';
import PlusOutlined from '@ant-design/icons/PlusOutlined';

export default function ForestAreasPage() {
  const { isAdmin } = useAuth();
  const [forestAreas, setForestAreas] = useState([]);
  const [landOwners, setLandOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingArea, setEditingArea] = useState(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    area: '',
    treeType: '',
    location: '',
    plantYear: '',
    status: 'Active',
    landOwnerId: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [areasData, ownersData] = await Promise.all([
        forestAreasAPI.getAll(),
        landOwnersAPI.getAll(),
      ]);
      setForestAreas(areasData);
      setLandOwners(ownersData);
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (area = null) => {
    if (area) {
      setEditingArea(area);
      setFormData({
        code: area.code || '',
        name: area.name || '',
        area: area.area || '',
        treeType: area.treeType || '',
        location: area.location || '',
        plantYear: area.plantYear || '',
        status: area.status || 'Active',
        landOwnerId: area.landOwnerId || '',
      });
    } else {
      setEditingArea(null);
      setFormData({
        code: '',
        name: '',
        area: '',
        treeType: '',
        location: '',
        plantYear: '',
        status: 'Active',
        landOwnerId: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingArea(null);
    setFormData({
      code: '',
      name: '',
      area: '',
      treeType: '',
      location: '',
      plantYear: '',
      status: 'Active',
      landOwnerId: '',
    });
  };

  const handleSubmit = async () => {
    try {
      setError('');
      const submitData = {
        ...formData,
        area: parseFloat(formData.area),
        plantYear: formData.plantYear ? parseInt(formData.plantYear) : null,
        landOwnerId: parseInt(formData.landOwnerId),
      };
      
      if (editingArea) {
        await forestAreasAPI.update(editingArea.id, submitData);
      } else {
        await forestAreasAPI.create(submitData);
      }
      handleCloseDialog();
      loadData();
    } catch (err) {
      setError(err.message || 'Failed to save forest area');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this forest area?')) {
      try {
        await forestAreasAPI.delete(id);
        loadData();
      } catch (err) {
        setError(err.message || 'Failed to delete forest area');
      }
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <MainCard>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h3">Forest Areas Management</Typography>
            {isAdmin() && (
              <Button variant="contained" startIcon={<PlusOutlined />} onClick={() => handleOpenDialog()}>
                Add Forest Area
              </Button>
            )}
          </Stack>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Code</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Area (ha)</TableCell>
                  <TableCell>Tree Type</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Plant Year</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Land Owner</TableCell>
                  {isAdmin() && <TableCell align="right">Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={isAdmin() ? 9 : 8} align="center">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : forestAreas.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={isAdmin() ? 9 : 8} align="center">
                      No forest areas found
                    </TableCell>
                  </TableRow>
                ) : (
                  forestAreas.map((area) => (
                    <TableRow key={area.id}>
                      <TableCell>{area.code}</TableCell>
                      <TableCell>{area.name}</TableCell>
                      <TableCell>{area.area}</TableCell>
                      <TableCell>{area.treeType || '-'}</TableCell>
                      <TableCell>{area.location || '-'}</TableCell>
                      <TableCell>{area.plantYear || '-'}</TableCell>
                      <TableCell>{area.status}</TableCell>
                      <TableCell>{area.landOwnerName || '-'}</TableCell>
                      {isAdmin() && (
                        <TableCell align="right">
                          <IconButton color="primary" onClick={() => handleOpenDialog(area)}>
                            <EditOutlined />
                          </IconButton>
                          <IconButton color="error" onClick={() => handleDelete(area.id)}>
                            <DeleteOutlined />
                          </IconButton>
                        </TableCell>
                      )}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </MainCard>
      </Grid>

      {isAdmin() && (
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>{editingArea ? 'Edit Forest Area' : 'Add Forest Area'}</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <TextField
                    label="Code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    fullWidth
                    required
                  />
                </Grid>
                <Grid size={6}>
                  <TextField
                    label="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    fullWidth
                    required
                  />
                </Grid>
                <Grid size={6}>
                  <TextField
                    label="Area (ha)"
                    type="number"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    fullWidth
                    required
                  />
                </Grid>
                <Grid size={6}>
                  <TextField
                    label="Tree Type"
                    value={formData.treeType}
                    onChange={(e) => setFormData({ ...formData, treeType: e.target.value })}
                    fullWidth
                  />
                </Grid>
                <Grid size={6}>
                  <TextField
                    label="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    fullWidth
                  />
                </Grid>
                <Grid size={6}>
                  <TextField
                    label="Plant Year"
                    type="number"
                    value={formData.plantYear}
                    onChange={(e) => setFormData({ ...formData, plantYear: e.target.value })}
                    fullWidth
                  />
                </Grid>
                <Grid size={6}>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    fullWidth
                  >
                    <MenuItem value="Active">Active</MenuItem>
                    <MenuItem value="Harvested">Harvested</MenuItem>
                    <MenuItem value="Paused">Paused</MenuItem>
                  </Select>
                </Grid>
                <Grid size={6}>
                  <InputLabel>Land Owner</InputLabel>
                  <Select
                    value={formData.landOwnerId}
                    onChange={(e) => setFormData({ ...formData, landOwnerId: e.target.value })}
                    fullWidth
                    required
                  >
                    <MenuItem value="">Select Land Owner</MenuItem>
                    {landOwners.map((owner) => (
                      <MenuItem key={owner.id} value={owner.id}>
                        {owner.name}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
              </Grid>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingArea ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Grid>
  );
}

