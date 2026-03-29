import { Typography, DialogContent } from "@mui/material";
import BaseModal from "../shared/BaseModal";

export default function ItemModal({ selectedItem, onClose }) {
  return (
    <BaseModal selectedItem={selectedItem} onClose={onClose}>
      {selectedItem && (
        <DialogContent>
          <img
            src={selectedItem.imageUrl}
            alt={selectedItem.label}
            style={{
              width: "100%",
              borderRadius: 8,
              marginBottom: 16,
            }}
          />

          <Typography variant="subtitle1" color="text.secondary">
            {selectedItem.subLabel}
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            {selectedItem.description}
          </Typography>
        </DialogContent>
      )}
    </BaseModal>
  );
}
