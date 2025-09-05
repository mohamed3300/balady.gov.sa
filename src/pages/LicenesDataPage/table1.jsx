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
// import Component from "../1-Main1/Component";
// import { GlobalContext } from "../../Context/GlobalContext";
// import TextFeildComponent from "../../Component/TextFeildComponent/TextFeildComponent";

// function createData(id, name, calories) {
//   return { id, name, calories };
// }

// const initialRows = [
//   createData(1, "  	تركي عواد بن معود الجحدلي ", " 	1085588828 "),

//   // ... أضف صفوف إضافية حسب الحاجة
// ];

// const Table1 = ({ dataList, formData }) => {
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
//             <TableCell align="right" sx={{ color: "#fff", px: "25px" }}>
//               #
//             </TableCell>
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",
//                 py: "0",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               اسم المالك
//             </TableCell>
//             <TableCell
//               align="right"
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",
//                 py: "0",
//                 color: "#fff",
//                 px: "70px",
//               }}
//             >
//               رقم الهوية
//             </TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {rows
//             // .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//             .map((row) => (
//               <TableRow key={row.id} sx={{ bgcolor: "#efecec" }}>
//                 <TableCell sx={{ width: "10px", py: "0" }}>1</TableCell>

//                 {dataList.map((input) => (
//                   <TableCell sx={{ minWidth: "150px", py: "0" }}>
//                     <TextFeildComponent
//                       isHidden={true}
//                       input={input}
//                       defaultValue={formData[input.name]}
//                     />
//                     {/* <TextField
//                       type={input.type}
//                       name={input.name}
//                       defaultValue={formData[input.name]}
//                       fullWidth
//                       InputProps={{ readOnly: !isAdminUser }}
//                       // disabled
//                       sx={{
//                         "& fieldset": { border: "none" },
//                       }}
//                     /> */}
//                     {/* <TextField
//                       fullWidth

//                       // value={row.name}
//                       sx={{ "& fieldset": { border: "none" } }}
//                       // onChange={(e) =>
//                       //   handleCellChange(row.id, "name", e.target.value)
//                       // }
//                       // autoComplete="non"
//                     /> */}
//                   </TableCell>
//                 ))}

//                 {/* <TableCell sx={{ minWidth: "150px", py: "0" }}>
//                   <TextField
//                     fullWidth
//                     value={row.name}
//                     sx={{ "& fieldset": { border: "none" } }}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "name", e.target.value)
//                     }
//                     autoComplete="non"
//                   />
//                 </TableCell> */}

//                 {/* <TableCell
//                   align="right"
//                   sx={{ minWidth: "150px", py: "0", border: "2px solid green" }}
//                 >
//                   <TextField
//                     sx={{ "& fieldset": { border: "none" } }}
//                     fullWidth
//                     value={row.calories}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "calories", e.target.value)
//                     }
//                     autoComplete="none"
//                   />
//                 </TableCell> */}
//               </TableRow>
//             ))}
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

// export default Table1;
