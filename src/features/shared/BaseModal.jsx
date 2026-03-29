import { Dialog, DialogTitle, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function BaseModal({ children, selectedItem, onClose }) {
  return (
    <Dialog open={!!selectedItem} onClose={onClose} maxWidth="md" fullWidth>
      {selectedItem && (
        <>
          <DialogTitle>
            {selectedItem.label}

            <IconButton
              onClick={onClose}
              sx={{ position: "absolute", right: 8, top: 8 }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent>{children}</DialogContent>
        </>
      )}
    </Dialog>
  );
}
