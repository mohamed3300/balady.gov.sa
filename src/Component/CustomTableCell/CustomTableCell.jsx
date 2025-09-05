import TableCell from "@mui/material/TableCell";

const CustomTableCell = ({
  content,
  fontWeight,
  minWidth,
  noPadding,
  isHead,
}) => {
  return (
    <TableCell
      align="center"
      sx={{
        fontSize: isHead && "20px",
        fontWeight: fontWeight,
        minWidth: minWidth ? minWidth : 250,
        textWrap: "nowrap",
        color: isHead && "#fff",
        padding: noPadding && 0,
      }}
    >
      {content}
    </TableCell>
  );
};

export default CustomTableCell;
