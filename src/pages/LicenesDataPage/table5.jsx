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

// const Table5 = ({ formData }) => {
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
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               رقم الإحداثي
//             </TableCell>
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               الإحداثي الشرقي
//             </TableCell>

//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               الإحداثي الشمالي
//             </TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {isAdminUser
//             ? [1, 2, 3, 4, 5].map((inputRow, inputRowIndex) => (
//                 <TableRow sx={{ bgcolor: "#fff" }}>
//                   {[
//                     {
//                       name: `coordinate_number_${inputRowIndex}`,
//                       type: "text",
//                     },
//                     {
//                       name: `coordinate_eastern_${inputRowIndex}`,
//                       type: "text",
//                     },
//                     {
//                       name: `coordinate_northern_${inputRowIndex}`,
//                       type: "text",
//                     },
//                   ].map((input) => (
//                     <TableCell sx={{ minWidth: "150px", py: "0" }}>
//                       <TextFeildComponent
//                         isHidden={true}
//                         input={input}
//                         defaultValue={
//                           formData["coordinates_data"][inputRowIndex]
//                             ? formData["coordinates_data"][inputRowIndex][
//                                 input.name
//                               ]
//                             : ""
//                         }
//                       />
//                       {/* <TextField
//                     fullWidth
//                     value={input}
//                     sx={{ "& fieldset": { border: "none" } }}
//                     // onChange={(e) =>
//                     //   handleCellChange(input, "name", e.target.value)
//                     // }
//                     autoComplete="non"
//                   /> */}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             : formData["coordinates_data"].map((inputRow, inputRowIndex) => (
//                 <TableRow sx={{ bgcolor: "#fff" }}>
//                   {[
//                     {
//                       name: `coordinate_number_${inputRowIndex}`,
//                       type: "text",
//                     },
//                     {
//                       name: `coordinate_eastern_${inputRowIndex}`,
//                       type: "text",
//                     },
//                     {
//                       name: `coordinate_northern_${inputRowIndex}`,
//                       type: "text",
//                     },
//                   ].map((input) => (
//                     <TableCell sx={{ minWidth: "150px", py: "0" }}>
//                       <TextFeildComponent
//                         isHidden={true}
//                         input={input}
//                         defaultValue={
//                           formData["coordinates_data"][inputRowIndex][
//                             input.name
//                           ]
//                         }
//                       />
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))}
//           {/* {rows
//             // .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//             .map((row) => (
//               <TableRow key={row.id} sx={{ bgcolor: "#fff" }}>
               

//                 <TableCell sx={{ minWidth: "150px", py: "0" }}>
//                   <TextField
//                     fullWidth
//                     value={row.name}
//                     sx={{ "& fieldset": { border: "none" } }}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "name", e.target.value)
//                     }
//                     autoComplete="non"
//                   />
//                 </TableCell>

//                 <TableCell align="right" sx={{ minWidth: "150px", py: "0" }}>
//                   <TextField
//                     sx={{ "& fieldset": { border: "none" } }}
//                     fullWidth
//                     value={row.calories}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "calories", e.target.value)
//                     }
//                     autoComplete="none"
//                   />
//                 </TableCell>

//                 <TableCell align="right" sx={{ minWidth: "150px", py: "0" }}>
//                   <TextField
//                     sx={{ "& fieldset": { border: "none" } }}
//                     fullWidth
//                     value={row.fat}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "fat", e.target.value)
//                     }
//                     autoComplete="none"
//                   />
//                 </TableCell>
//               </TableRow>
//             ))} */}
//         </TableBody>
//         {/* <TableFooter>
//           <TableRow sx={{backgroundImage:"linear-gradient(to left , #fff, #615d5de4)"  }}>
//             <TablePagination
//               rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
//               colSpan={9}
//               count={rows.length}
//               rowsPerPage={rowsPerPage}
//               page={page}
//               SelectProps={{
//                 inputProps: {
//                   'aria-label': 'rows per page',
//                 },
//                 native: true,
//               }}
//               onPageChange={handleChangePage}
//               onRowsPerPageChange={handleChangeRowsPerPage}
//             />
//           </TableRow>
//           <TableRow>
//             <TableCell>
//               <IconButton onClick={handleAddRow}>
//                 <AddIcon />
//               </IconButton>
//             </TableCell>
//           </TableRow>
//         </TableFooter> */}
//       </Table>
//     </TableContainer>
//   );
// };

// export default Table5;
