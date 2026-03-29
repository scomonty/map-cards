import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert,
} from "@mui/material";
import { selectFilteredData } from "../filters/selectors";
import ItemModal from "./ItemModal";

export default function CardList({ loading, error }) {
  const filteredData = useSelector(selectFilteredData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (!loading) setHasLoaded(true);
  }, [loading]);

  function CenteredContainer({ children }) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        width="100%"
      >
        {children}
      </Box>
    );
  }

  if (error)
    return (
      <CenteredContainer>
        <Alert severity="error">
          something went wrong, please try again later.
        </Alert>
      </CenteredContainer>
    );
  if (!hasLoaded)
    return (
      <CenteredContainer>
        <CircularProgress />
      </CenteredContainer>
    );
  if (hasLoaded && !filteredData.length)
    return (
      <CenteredContainer>
        <Typography variant="h3">No results found</Typography>
      </CenteredContainer>
    );

  return (
    <>
      <Grid
        container
        spacing={3}
        sx={{ paddingTop: "10px", justifyContent: "center" }}
      >
        <Grid xs={12} sm={6} md={4}>
          <Box sx={{ mx: "auto", px: 2, display: "flex" }}>
            <Grid container spacing={3} sx={{ justifyContent: "center" }}>
              {filteredData.map((item, index) => (
                <Grid xs={12} key={`${item.id}-${item.subLabel}-${index}`}>
                  <Card
                    onClick={() => setSelectedItem(item)}
                    sx={{
                      borderRadius: 3,
                      maxWidth: 345,
                      mx: "auto",
                      cursor: "pointer",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: 6,
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      loading="lazy"
                      sx={{ height: 160, objectFit: "cover" }}
                      image={item.imageUrl}
                      alt={item.label}
                    />

                    <CardContent>
                      <Typography variant="h6">{item.label}</Typography>

                      <Typography variant="body2" color="text.secondary">
                        {item.subLabel}
                      </Typography>

                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {item.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>
      </Grid>

      <ItemModal
        selectedItem={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </>
  );
}
