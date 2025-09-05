import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import html2canvas from "html2canvas";
import { saveAs } from "file-saver";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import { frontEndBaseUrl } from "../../Context/GlobalContext";

export default function QrCodeModal({
  isQrDialogOpen,
  handleQrDialogClose,
  userID,
}) {
  const qrCodeRef = useRef(null);
  const navigation = useNavigate();

  const handleDownloadQRCode = () => {
    if (qrCodeRef.current) {
      html2canvas(qrCodeRef.current).then((canvas) => {
        canvas.toBlob((blob) => {
          saveAs(blob, `qrcode-user-${userID}.png`);
        });
      });
    }
  };

  return (
    <>
      <Dialog
        dir="rtl"
        sx={{
          width: "100%",
          height: "100%",
          margin: "auto",
          ".MuiPaper-root": {
            width: "400px",
            height: "550px",
          },
        }}
        open={isQrDialogOpen}
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>
          {"صورة الماسح الضوئي"}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleQrDialogClose}
          sx={{
            position: "absolute",
            left: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent
          dividers
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: "300px",
              height: "300px",
            }}
            ref={qrCodeRef}
          >
            <QRCodeSVG
              width={"100%"}
              height={"100%"}
              value={`${frontEndBaseUrl}/user/${userID}`}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          {[
            {
              idBtn: "download",
              handle: () => handleDownloadQRCode(),
              text: "تحميل",
            },
            {
              idBtn: "close",
              handle: () => {
                navigation(`/user/${userID}`);
                window.location.reload();
              },
              text: "عرض التفاصيل",
            },
          ].map((button) => (
            <Button
              key={button.idBtn}
              variant="outlined"
              color="success"
              sx={{ fontWeight: "900", marginX: "5px" }}
              size="large"
              onClick={button.handle}
            >
              {button.text}
            </Button>
          ))}
        </DialogActions>
      </Dialog>
    </>
  );
}
