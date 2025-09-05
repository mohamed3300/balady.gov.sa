// import React, { useContext, useState } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableFooter from "@mui/material/TableFooter";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import IconButton from "@mui/material/IconButton";
// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";
// import TextField from "@mui/material/TextField";
// import TableHead from "@mui/material/TableHead";
// import TextFeildComponent from "../../Component/TextFeildComponent/TextFeildComponent";
// import { GlobalContext } from "../../Context/GlobalContext";

// function createData(id, name, calories, fat) {
//   return { id, name, calories, fat };
// }

// const initialRows = [
//   createData(1, " 6478984 ", " 	40.60746651599999", " 	21.377321215999984"),
//   createData(2, " 6478984 ", " 	40.60746651599999", " 	21.377321215999984"),
//   createData(3, " 6478984 ", " 	40.60746651599999", " 	21.377321215999984"),
//   createData(4, " 6478984 ", " 	40.60746651599999", " 	21.377321215999984"),
//   createData(5, " 6478984 ", " 	40.60746651599999", " 	21.377321215999984"),

//   // ... أضف صفوف إضافية حسب الحاجة
// ];

// const Table2 = ({ formData, dataList }) => {
//   const { isAdminUser } = useContext(GlobalContext);
//   const [rows, setRows] = useState(initialRows);
//   //   const [page, setPage] = useState(0);
//   //   const [rowsPerPage, setRowsPerPage] = useState(5);

//   //   const handleChangePage = (event, newPage) => {
//   //     setPage(newPage);
//   //   };

//   //   const handleChangeRowsPerPage = (event) => {
//   //     setRowsPerPage(parseInt(event.target.value, 10));
//   //     setPage(0);
//   //   };

//   //   const handleAddRow = () => {
//   //     const newRow = createData(rows.length + 1, '', 0, 0);
//   //     setRows([...rows, newRow]);
//   //   };

//   //   const handleDeleteRow = (id) => {
//   //     const updatedRows = rows.filter((row) => row.id !== id);
//   //     setRows(updatedRows);
//   //   };

//   const handleCellChange = (id, property, value) => {
//     const updatedRows = rows.map((row) =>
//       row.id === id ? { ...row, [property]: value } : row
//     );
//     setRows(updatedRows);
//   };

//   return (
//     <TableContainer component={Paper}>
//       <Table sx={{ minWidth: 120 }} aria-label="custom pagination table">
//         <TableHead sx={{ bgcolor: "#07706d" }}>
//           <TableRow>
//             {/* <TableCell align="right" sx={{color:"#fff" ,px:"25px"}}> # </TableCell> */}
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               مكون البناء
//             </TableCell>
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               مساحة الدور
//             </TableCell>

//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               عدد الادوار
//             </TableCell>
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               عدد الوحدات
//             </TableCell>
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               استخدام المكون
//             </TableCell>
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               نسبة البناء
//             </TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {dataList.map((inputRow) => (
//             <TableRow key={inputRow.name}>
//               <TableCell sx={{ p: "0" }} align="center">
//                 <TextField
//                   fullWidth
//                   value={inputRow.label}
//                   sx={{ "& fieldset": { border: "none" } }}
//                 />
//               </TableCell>
//               {[
//                 {
//                   name: `floor_area_${inputRow.name}`,
//                   type: "text",
//                 },
//                 {
//                   name: `floor_count_${inputRow.name}`,
//                   type: "text",
//                 },
//                 {
//                   name: `units_count_${inputRow.name}`,
//                   type: "text",
//                 },
//                 {
//                   name: `component_usage_${inputRow.name}`,
//                   type: "text",
//                 },
//                 {
//                   name: `construction_ratio_${inputRow.name}`,
//                   type: "text",
//                 },
//               ].map((input) => (
//                 <TableCell sx={{ p: "0" }}>
//                   <TextFeildComponent
//                     isHidden={true}
//                     input={input}
//                     defaultValue={
//                       formData[inputRow.name]
//                         ? formData[inputRow.name][input.name]
//                         : ""
//                     }
//                   />
//                 </TableCell>
//               ))}
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </TableContainer>
//   );
// };

// export default Table2;
