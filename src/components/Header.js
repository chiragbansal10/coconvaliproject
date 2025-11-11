// // // import React, { useState } from 'react';
// // // import './Header.css';

// // // function Header() {
// // //   const [showMegaMenu, setShowMegaMenu] = useState(false);
// // //   const [activeCategory, setActiveCategory] = useState('');

// // //   const toggleMegaMenu = () => {
// // //     setShowMegaMenu(!showMegaMenu);
// // //     if (!showMegaMenu) {
// // //       setActiveCategory('');
// // //     }
// // //   };

// // //   const handleCategoryHover = (category) => {
// // //     setActiveCategory(category);
// // //   };

// // //   return (
// // //     <div className="header-wrapper">
// // //       {/* Top black bar with discount */}
// // //       <div className="top-bar">
// // //         10% DISCOUNT FOR REGISTERED USERS
// // //       </div>

// // //       {/* Main header */}
// // //       <header className="header-container">
// // //         {/* Left side logo */}
// // //         <div className="header-left">
// // //           <div className="logo">coconvali</div>
// // //           {/* Navigation */}
// // //           <nav className="main-nav">
// // //             <div className="nav-buttons">
// // //               <button
// // //                 className={`btn ${showMegaMenu ? 'btn-black active' : 'btn-black'}`}
// // //                 onClick={toggleMegaMenu}
// // //               >
// // //                 PRODUCTS
// // //               </button>
// // //               <button className="btn btn-outline">WORKSHOPS</button>
// // //               <button className="btn btn-outline">COMMITMENTS</button>
// // //             </div>
// // //           </nav>
// // //         </div>

// // //         {/* Right side search & icons */}
// // //         <div className="header-right">
// // //           <div className="search-box">
// // //             <span className="icon search-icon">🔍</span>
// // //             <input type="text" placeholder="Search for a product or service..." />
// // //           </div>

// // //           <span className="icon header-icon" title="Locations">📍</span>
// // //           <span className="icon header-icon" title="Notifications">🔔</span>
// // //           <span className="icon header-icon" title="Messages">💬</span>
// // //           <span className="icon header-icon" title="Favorites">❤️</span>
// // //           <span className="icon header-icon" title="Profile">👤</span>
// // //           <div className="cart-icon">
// // //             <span className="icon">🛒</span>
// // //             <span className="cart-count">2</span>
// // //           </div>
// // //         </div>
// // //       </header>

// // //       {/* Mega Menu */}
// // //       <div className={`mega-menu ${showMegaMenu ? 'show' : ''}`}>
// // //         <div className="mega-menu-container">
// // //           {/* Horizontal Categories */}
// // //           <div className="mega-menu-categories-horizontal">
// // //             <div className="mega-menu-items-horizontal">
// // //               <div 
// // //                 className={`mega-menu-item-horizontal ${activeCategory === 'living-room' ? 'active' : ''}`}
// // //                 onMouseEnter={() => handleCategoryHover('living-room')}
// // //               >
// // //                 <h3>Living Room</h3>
// // //               </div>
// // //               <div 
// // //                 className={`mega-menu-item-horizontal ${activeCategory === 'dining-room' ? 'active' : ''}`}
// // //                 onMouseEnter={() => handleCategoryHover('dining-room')}
// // //               >
// // //                 <h3>Dining Room</h3>
// // //               </div>
// // //               <div 
// // //                 className={`mega-menu-item-horizontal ${activeCategory === 'bathroom' ? 'active' : ''}`}
// // //                 onMouseEnter={() => handleCategoryHover('bathroom')}
// // //               >
// // //                 <h3>Bathroom</h3>
// // //               </div>
// // //               <div 
// // //                 className={`mega-menu-item-horizontal ${activeCategory === 'bedroom' ? 'active' : ''}`}
// // //                 onMouseEnter={() => handleCategoryHover('bedroom')}
// // //               >
// // //                 <h3>Bedroom</h3>
// // //               </div>
// // //               <div 
// // //                 className={`mega-menu-item-horizontal ${activeCategory === 'decor' ? 'active' : ''}`}
// // //                 onMouseEnter={() => handleCategoryHover('decor')}
// // //               >
// // //                 <h3>Decor</h3>
// // //               </div>
// // //               <div 
// // //                 className={`mega-menu-item-horizontal ${activeCategory === 'garden' ? 'active' : ''}`}
// // //                 onMouseEnter={() => handleCategoryHover('garden')}
// // //               >
// // //                 <h3>Garden</h3>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Content Area (List + Image) */}
// // //           <div className="mega-menu-details">
// // //             {activeCategory === 'living-room' && (
// // //               <div className="category-content">
// // //                 <div className="category-list">
                
// // //                   <ul>
// // //                     <li>TV Stands</li>
// // //                     <li>Coffee Tables</li>
// // //                     <li>Console Tables</li>
// // //                     <li>Bookcases</li>
// // //                     <li>Sofas</li>
// // //                     <li>Armchairs & Benches</li>
// // //                     <li>Side Tables</li>
// // //                     <li>Chests of Drawers</li>
// // //                     <li>Mirrors</li>
// // //                     <li>Decor</li>
// // //                     <li>View all</li>
// // //                   </ul>
// // //                 </div>
// // //                 <div className="category-image">
// // //                   <div className="image-placeholder">
// // //                     Living Room Image
// // //                     <div className="image-sample">
// // //                       🛋️
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             )}
            
// // //             {activeCategory === 'dining-room' && (
// // //               <div className="category-content">
// // //                 <div className="category-list">
                  
// // //                   <ul>
// // //                     <li>Sideboards</li>
// // //                     <li>Dining Tables</li>
// // //                     <li>Chairs</li>
// // //                     <li>Cupboards</li>
// // //                     <li>Kitchen Dressers and Cabinets</li>
// // //                     <li>Mirrors</li>
// // //                     <li>Decor</li>
// // //                     <li>View all</li>
// // //                   </ul>
// // //                 </div>
// // //                 <div className="category-image">
// // //                   <div className="image-placeholder">
// // //                     Dining Room Image
// // //                     <div className="image-sample">
// // //                       🍽️
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {activeCategory === 'bathroom' && (
// // //               <div className="category-content">
// // //                 <div className="category-list">
                 
// // //                   <ul>
// // //                     <li>Bathroom washbasin units</li>
// // //                     <li>Compact Vanity units</li>
// // //                     <li>Basins</li>
// // //                     <li>Cupboards</li>
// // //                     <li>Bathroom Cabinet</li>
// // //                     <li>Shelves</li>
// // //                     <li>Mirrors</li>
// // //                     <li>Towel Rails</li>
// // //                     <li>Decor</li>
// // //                     <li>View all</li>
// // //                   </ul>
// // //                 </div>
// // //                 <div className="category-image">
// // //                   <div className="image-placeholder">
// // //                     Bathroom Image
// // //                     <div className="image-sample">
// // //                       🚿
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {activeCategory === 'bedroom' && (
// // //               <div className="category-content">
// // //                 <div className="category-list">
                
// // //                   <ul>
// // //                     <li>Beds & Headboards</li>
// // //                     <li>Bedside Tables</li>
// // //                     <li>Chests of Drawers</li>
// // //                     <li>Cupboards & Wardrobes</li>
// // //                     <li>Console Tables</li>
// // //                     <li>Bookcases</li>
// // //                     <li>Office Desks</li>
// // //                     <li>Kids Bedroom</li>
// // //                     <li>Mirrors</li>
// // //                     <li>Decor</li>
// // //                     <li>View all</li>
// // //                   </ul>
// // //                 </div>
// // //                 <div className="category-image">
// // //                   <div className="image-placeholder">
// // //                     Bedroom Image
// // //                     <div className="image-sample">
// // //                       🛏️
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {activeCategory === 'decor' && (
// // //               <div className="category-content">
// // //                 <div className="category-list">
                
// // //                   <ul>
// // //                     <li>Home Decor</li>
// // //                     <li>Storage</li>
// // //                     <li>Vases & Candle Holders</li>
// // //                     <li>Lamps</li>
// // //                     <li>Mirrors</li>
// // //                     <li>View all</li>
// // //                   </ul>
// // //                 </div>
// // //                 <div className="category-image">
// // //                   <div className="image-placeholder">
// // //                     Decor Image
// // //                     <div className="image-sample">
// // //                       🎨
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {activeCategory === 'garden' && (
// // //               <div className="category-content">
// // //                 <div className="category-list">
                
// // //                   <ul>
// // //                     <li>Garden Tables</li>
// // //                     <li>Garden Chairs</li>
// // //                     <li>Lounge Sets</li>
// // //                     <li>Garden Furniture Sets</li>
// // //                     <li>Decor</li>
// // //                     <li>View all</li>
// // //                   </ul>
// // //                 </div>
// // //                 <div className="category-image">
// // //                   <div className="image-placeholder">
// // //                     Garden Image
// // //                     <div className="image-sample">
// // //                       🌿
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {!activeCategory && (
// // //               <div className="no-category-selected">
// // //                 <p>Hover over a category to see products</p>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default Header;
// // import React, { useState } from 'react';
// // import './Header.css';

// // function Header() {
// //   const [showMegaMenu, setShowMegaMenu] = useState(false);
// //   const [activeCategory, setActiveCategory] = useState('');

// //   const toggleMegaMenu = () => {
// //     setShowMegaMenu(!showMegaMenu);
// //     if (!showMegaMenu) {
// //       setActiveCategory('');
// //     }
// //   };

// //   const handleCategoryHover = (category) => {
// //     setActiveCategory(category);
// //   };

// //   // Image URLs for different categories
// //   const categoryImages = {
// //     'living-room': 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=500&q=60',
// //     'dining-room': 'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=500&q=60',
// //     'bathroom': 'https://images.unsplash.com/photo-1584620844583-8531a6d6d3c5?auto=format&fit=crop&w=500&q=60',
// //     'bedroom': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=60',
// //     'decor': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=60',
// //     'garden': 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=500&q=60'
// //   };

// //   return (
// //     <div className="header-wrapper">
// //       {/* Top black bar with discount */}
// //       <div className="top-bar">
// //         10% DISCOUNT FOR REGISTERED USERS
// //       </div>

// //       {/* Main header */}
// //       <header className="header-container">
// //         {/* Left side logo */}
// //         <div className="header-left">
// //           <div className="logo">coconvali</div>
// //           {/* Navigation */}
// //           <nav className="main-nav">
// //             <div className="nav-buttons">
// //               <button
// //                 className={`btn ${showMegaMenu ? 'btn-black active' : 'btn-black'}`}
// //                 onClick={toggleMegaMenu}
// //               >
// //                 PRODUCTS
// //               </button>
// //               <button className="btn btn-outline">WORKSHOPS</button>
// //               <button className="btn btn-outline">COMMITMENTS</button>
// //             </div>
// //           </nav>
// //         </div>

// //         {/* Right side search & icons */}
// //         <div className="header-right">
// //           <div className="search-box">
// //             <span className="icon search-icon">🔍</span>
// //             <input type="text" placeholder="Search for a product or service..." />
// //           </div>

// //           <span className="icon header-icon" title="Locations">📍</span>
// //           <span className="icon header-icon" title="Notifications">🔔</span>
// //           <span className="icon header-icon" title="Messages">💬</span>
// //           <span className="icon header-icon" title="Favorites">❤️</span>
// //           <span className="icon header-icon" title="Profile">👤</span>
// //           <div className="cart-icon">
// //             <span className="icon">🛒</span>
// //             <span className="cart-count">2</span>
// //           </div>
// //         </div>
// //       </header>

// //       {/* Mega Menu */}
// //       <div className={`mega-menu ${showMegaMenu ? 'show' : ''}`}>
// //         <div className="mega-menu-container">
// //           {/* Horizontal Categories */}
// //           <div className="mega-menu-categories-horizontal">
// //             <div className="mega-menu-items-horizontal">
// //               <div 
// //                 className={`mega-menu-item-horizontal ${activeCategory === 'living-room' ? 'active' : ''}`}
// //                 onMouseEnter={() => handleCategoryHover('living-room')}
// //               >
// //                 <h3>Living Room</h3>
// //               </div>
// //               <div 
// //                 className={`mega-menu-item-horizontal ${activeCategory === 'dining-room' ? 'active' : ''}`}
// //                 onMouseEnter={() => handleCategoryHover('dining-room')}
// //               >
// //                 <h3>Dining Room</h3>
// //               </div>
// //               <div 
// //                 className={`mega-menu-item-horizontal ${activeCategory === 'bathroom' ? 'active' : ''}`}
// //                 onMouseEnter={() => handleCategoryHover('bathroom')}
// //               >
// //                 <h3>Bathroom</h3>
// //               </div>
// //               <div 
// //                 className={`mega-menu-item-horizontal ${activeCategory === 'bedroom' ? 'active' : ''}`}
// //                 onMouseEnter={() => handleCategoryHover('bedroom')}
// //               >
// //                 <h3>Bedroom</h3>
// //               </div>
// //               <div 
// //                 className={`mega-menu-item-horizontal ${activeCategory === 'decor' ? 'active' : ''}`}
// //                 onMouseEnter={() => handleCategoryHover('decor')}
// //               >
// //                 <h3>Decor</h3>
// //               </div>
// //               <div 
// //                 className={`mega-menu-item-horizontal ${activeCategory === 'garden' ? 'active' : ''}`}
// //                 onMouseEnter={() => handleCategoryHover('garden')}
// //               >
// //                 <h3>Garden</h3>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Content Area (List + Image) */}
// //           <div className="mega-menu-details">
// //             {activeCategory && (
// //               <div className="category-content">
// //                 <div className="category-list">
// //                   <ul>
// //                     {activeCategory === 'living-room' && (
// //                       <>
// //                         <li>TV Stands</li>
// //                         <li>Coffee Tables</li>
// //                         <li>Console Tables</li>
// //                         <li>Bookcases</li>
// //                         <li>Sofas</li>
// //                         <li>Armchairs & Benches</li>
// //                         <li>Side Tables</li>
// //                         <li>Chests of Drawers</li>
// //                         <li>Mirrors</li>
// //                         <li>Decor</li>
// //                         <li>View all</li>
// //                       </>
// //                     )}
                    
// //                     {activeCategory === 'dining-room' && (
// //                       <>
// //                         <li>Sideboards</li>
// //                         <li>Dining Tables</li>
// //                         <li>Chairs</li>
// //                         <li>Cupboards</li>
// //                         <li>Kitchen Dressers and Cabinets</li>
// //                         <li>Mirrors</li>
// //                         <li>Decor</li>
// //                         <li>View all</li>
// //                       </>
// //                     )}

// //                     {activeCategory === 'bathroom' && (
// //                       <>
// //                         <li>Bathroom washbasin units</li>
// //                         <li>Compact Vanity units</li>
// //                         <li>Basins</li>
// //                         <li>Cupboards</li>
// //                         <li>Bathroom Cabinet</li>
// //                         <li>Shelves</li>
// //                         <li>Mirrors</li>
// //                         <li>Towel Rails</li>
// //                         <li>Decor</li>
// //                         <li>View all</li>
// //                       </>
// //                     )}

// //                     {activeCategory === 'bedroom' && (
// //                       <>
// //                         <li>Beds & Headboards</li>
// //                         <li>Bedside Tables</li>
// //                         <li>Chests of Drawers</li>
// //                         <li>Cupboards & Wardrobes</li>
// //                         <li>Console Tables</li>
// //                         <li>Bookcases</li>
// //                         <li>Office Desks</li>
// //                         <li>Kids Bedroom</li>
// //                         <li>Mirrors</li>
// //                         <li>Decor</li>
// //                         <li>View all</li>
// //                       </>
// //                     )}

// //                     {activeCategory === 'decor' && (
// //                       <>
// //                         <li>Home Decor</li>
// //                         <li>Storage</li>
// //                         <li>Vases & Candle Holders</li>
// //                         <li>Lamps</li>
// //                         <li>Mirrors</li>
// //                         <li>View all</li>
// //                       </>
// //                     )}

// //                     {activeCategory === 'garden' && (
// //                       <>
// //                         <li>Garden Tables</li>
// //                         <li>Garden Chairs</li>
// //                         <li>Lounge Sets</li>
// //                         <li>Garden Furniture Sets</li>
// //                         <li>Decor</li>
// //                         <li>View all</li>
// //                       </>
// //                     )}
// //                   </ul>
// //                 </div>
// //                 <div className="category-image">
// //                   <div className="image-placeholder">
// //                     <img 
// //                       src={categoryImages[activeCategory]} 
// //                       alt={activeCategory.replace('-', ' ')}
// //                       className="category-image-content"
// //                     />
// //                   </div>
// //                 </div>
// //               </div>
// //             )}

// //             {!activeCategory && (
// //               <div className="no-category-selected">
// //                 <p>Hover over a category to see products</p>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
      
// //     </div>
    
// //   );
// // }

// // export default Header;
// import React, { useState } from 'react';
// import './Header.css';

// function Header() {
//   const [showMegaMenu, setShowMegaMenu] = useState(false);
//   const [activeCategory, setActiveCategory] = useState('');

//   const toggleMegaMenu = () => {
//     setShowMegaMenu(!showMegaMenu);
//     if (!showMegaMenu) {
//       setActiveCategory('');
//     }
//   };

//   const handleCategoryHover = (category) => {
//     setActiveCategory(category);
//   };

//   // Image URLs for different categories
//   const categoryImages = {
//     'living-room': 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=500&q=60',
//     'dining-room': 'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=500&q=60',
//     'bathroom': 'https://images.unsplash.com/photo-1584620844583-8531a6d6d3c5?auto=format&fit=crop&w=500&q=60',
//     'bedroom': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=60',
//     'decor': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=60',
//     'garden': 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=500&q=60'
//   };

//   return (
//     <div className="header-wrapper">
//       {/* Top black bar with discount */}
//       <div className="top-bar">
//         10% DISCOUNT FOR REGISTERED USERS
//       </div>

//       {/* Main header */}
//       <header className="header-container">
//         {/* Left side logo */}
//         <div className="header-left">
//           <div className="logo">coconvali</div>
//           {/* Navigation */}
//           <nav className="main-nav">
//             <div className="nav-buttons">
//               <button
//                 className={`btn ${showMegaMenu ? 'btn-black active' : 'btn-black'}`}
//                 onClick={toggleMegaMenu}
//               >
//                 PRODUCTS
//               </button>
//               <button className="btn btn-outline">WORKSHOPS</button>
//               <button className="btn btn-outline">COMMITMENTS</button>
//             </div>
//           </nav>
//         </div>

//         {/* Right side search & icons */}
//         <div className="header-right">
//           <div className="search-box">
//             <span className="icon search-icon">🔍</span>
//             <input type="text" placeholder="Search for a product or service..." />
//           </div>

//           <span className="icon header-icon" title="Locations">📍</span>
//           <span className="icon header-icon" title="Notifications">🔔</span>
//           <span className="icon header-icon" title="Messages">💬</span>
//           <span className="icon header-icon" title="Favorites">❤️</span>
//           <span className="icon header-icon" title="Profile">👤</span>
//           <div className="cart-icon">
//             <span className="icon">🛒</span>
//             <span className="cart-count">2</span>
//           </div>
//         </div>
//       </header>

//       {/* Mega Menu */}
//       <div className={`mega-menu ${showMegaMenu ? 'show' : ''}`}>
//         <div className="mega-menu-container">
//           {/* Horizontal Categories */}
//           <div className="mega-menu-categories-horizontal">
//             <div className="mega-menu-items-horizontal">
//               <div 
//                 className={`mega-menu-item-horizontal ${activeCategory === 'living-room' ? 'active' : ''}`}
//                 onMouseEnter={() => handleCategoryHover('living-room')}
//               >
//                 <h3>Living Room</h3>
//               </div>
//               <div 
//                 className={`mega-menu-item-horizontal ${activeCategory === 'dining-room' ? 'active' : ''}`}
//                 onMouseEnter={() => handleCategoryHover('dining-room')}
//               >
//                 <h3>Dining Room</h3>
//               </div>
//               <div 
//                 className={`mega-menu-item-horizontal ${activeCategory === 'bathroom' ? 'active' : ''}`}
//                 onMouseEnter={() => handleCategoryHover('bathroom')}
//               >
//                 <h3>Bathroom</h3>
//               </div>
//               <div 
//                 className={`mega-menu-item-horizontal ${activeCategory === 'bedroom' ? 'active' : ''}`}
//                 onMouseEnter={() => handleCategoryHover('bedroom')}
//               >
//                 <h3>Bedroom</h3>
//               </div>
//               <div 
//                 className={`mega-menu-item-horizontal ${activeCategory === 'decor' ? 'active' : ''}`}
//                 onMouseEnter={() => handleCategoryHover('decor')}
//               >
//                 <h3>Decor</h3>
//               </div>
//               <div 
//                 className={`mega-menu-item-horizontal ${activeCategory === 'garden' ? 'active' : ''}`}
//                 onMouseEnter={() => handleCategoryHover('garden')}
//               >
//                 <h3>Garden</h3>
//               </div>
//             </div>
//           </div>

//           {/* Content Area (List + Image) */}
//           <div className="mega-menu-details">
//             {activeCategory && (
//               <div className="category-content">
//                 <div className="category-list">
//                   <ul>
//                     {activeCategory === 'living-room' && (
//                       <>
//                         <li>TV Stands</li>
//                         <li>Coffee Tables</li>
//                         <li>Console Tables</li>
//                         <li>Bookcases</li>
//                         <li>Sofas</li>
//                         <li>Armchairs & Benches</li>
//                         <li>Side Tables</li>
//                         <li>Chests of Drawers</li>
//                         <li>Mirrors</li>
//                         <li>Decor</li>
//                         <li>View all</li>
//                       </>
//                     )}
                    
//                     {activeCategory === 'dining-room' && (
//                       <>
//                         <li>Sideboards</li>
//                         <li>Dining Tables</li>
//                         <li>Chairs</li>
//                         <li>Cupboards</li>
//                         <li>Kitchen Dressers and Cabinets</li>
//                         <li>Mirrors</li>
//                         <li>Decor</li>
//                         <li>View all</li>
//                       </>
//                     )}

//                     {activeCategory === 'bathroom' && (
//                       <>
//                         <li>Bathroom washbasin units</li>
//                         <li>Compact Vanity units</li>
//                         <li>Basins</li>
//                         <li>Cupboards</li>
//                         <li>Bathroom Cabinet</li>
//                         <li>Shelves</li>
//                         <li>Mirrors</li>
//                         <li>Towel Rails</li>
//                         <li>Decor</li>
//                         <li>View all</li>
//                       </>
//                     )}

//                     {activeCategory === 'bedroom' && (
//                       <>
//                         <li>Beds & Headboards</li>
//                         <li>Bedside Tables</li>
//                         <li>Chests of Drawers</li>
//                         <li>Cupboards & Wardrobes</li>
//                         <li>Console Tables</li>
//                         <li>Bookcases</li>
//                         <li>Office Desks</li>
//                         <li>Kids Bedroom</li>
//                         <li>Mirrors</li>
//                         <li>Decor</li>
//                         <li>View all</li>
//                       </>
//                     )}

//                     {activeCategory === 'decor' && (
//                       <>
//                         <li>Home Decor</li>
//                         <li>Storage</li>
//                         <li>Vases & Candle Holders</li>
//                         <li>Lamps</li>
//                         <li>Mirrors</li>
//                         <li>View all</li>
//                       </>
//                     )}

//                     {activeCategory === 'garden' && (
//                       <>
//                         <li>Garden Tables</li>
//                         <li>Garden Chairs</li>
//                         <li>Lounge Sets</li>
//                         <li>Garden Furniture Sets</li>
//                         <li>Decor</li>
//                         <li>View all</li>
//                       </>
//                     )}
//                   </ul>
//                 </div>
//                 <div className="category-image">
//                   <div className="image-placeholder">
//                     <img 
//                       src={categoryImages[activeCategory]} 
//                       alt={activeCategory.replace('-', ' ')}
//                       className="category-image-content"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}

//             {!activeCategory && (
//               <div className="no-category-selected">
//                 <p>Hover over a category to see products</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
      
     
//       <section className="hero" style={{ position: 'relative', overflow: 'hidden', minHeight: '400px' }}>
//         <video 
//           className="brand-video"
//           autoPlay 
//           loop 
//           muted
//           playsInline
//           style={{
//             position: 'absolute',
//             top: 0,
//             left: 0,
//             width: '100%',
//             height: '100%',
//             objectFit: 'cover',
//             zIndex: 0
//           }}
//           poster="https://media.tikamoon.com/video/upload/f_auto/q_auto:best/w_1440/v1753278628/website/editorial/HP_video_marque_desk_UK"
//         >
//           <source 
//             src="https://media.tikamoon.com/video/upload/f_auto:video/q_auto:best/w_1400/v1753278628/website/editorial/HP_video_marque_desk_UK" 
//             type="video/mp4" 
//           />
//         </video>
//         <div style={{ position: 'relative', zIndex: 1, color: 'white', textAlign: 'center', paddingTop: '100px' }}>
//           <h1>An elegant signature</h1>
//           <p>-15% off bathroom furniture* with code BATH125</p>
//           <p>CELEBRATE. SHARE. CONNECT.</p>
//           <p>Our worlds</p>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Header;
import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState('');

  const toggleMegaMenu = () => {
    setShowMegaMenu(!showMegaMenu);
    if (!showMegaMenu) {
      setActiveCategory('');
    }
  };

  const handleCategoryHover = (category) => {
    setActiveCategory(category);
  };

  // Image URLs for different categories
  const categoryImages = {
    'living-room': 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=500&q=60',
    'dining-room': 'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=500&q=60',
    'bathroom': 'https://images.unsplash.com/photo-1584620844583-8531a6d6d3c5?auto=format&fit=crop&w=500&q=60',
    'bedroom': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=60',
    'decor': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=60',
    'garden': 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=500&q=60'
  };

  return (
    <div className="header-wrapper">
      {/* Top black bar with discount */}
      <div className="top-bar">
        10% DISCOUNT FOR REGISTERED USERS
      </div>

      {/* Main header */}
      <header className="header-container">
        {/* Left side logo */}
        <div className="header-left">
          <div className="logo">coconvali</div>
          {/* Navigation */}
          <nav className="main-nav">
            <div className="nav-buttons">
              <button
                className={`btn ${showMegaMenu ? 'btn-black active' : 'btn-black'}`}
                onClick={toggleMegaMenu}
              >
                PRODUCTS
              </button>
              <button className="btn btn-outline">WORKSHOPS</button>
              <button className="btn btn-outline">COMMITMENTS</button>
            </div>
          </nav>
        </div>

        {/* Right side search & icons */}
        <div className="header-right">
          <div className="search-box">
            <span className="icon search-icon">🔍</span>
            <input type="text" placeholder="Search for a product or service..." />
          </div>

          <span className="icon header-icon" title="Locations">📍</span>
          <span className="icon header-icon" title="Notifications">🔔</span>
          <span className="icon header-icon" title="Messages">💬</span>
          <span className="icon header-icon" title="Favorites">❤️</span>
          <span className="icon header-icon" title="Profile">👤</span>
          <div className="cart-icon">
            <span className="icon">🛒</span>
            <span className="cart-count">2</span>
          </div>
        </div>

        {/* Mega Menu - Positioned absolutely to overlay without pushing content */}
        <div className={`mega-menu ${showMegaMenu ? 'show' : ''}`}>
          <div className="mega-menu-container">
            {/* Horizontal Categories */}
            <div className="mega-menu-categories-horizontal">
              <div className="mega-menu-items-horizontal">
                <div 
                  className={`mega-menu-item-horizontal ${activeCategory === 'living-room' ? 'active' : ''}`}
                  onMouseEnter={() => handleCategoryHover('living-room')}
                >
                  <h3>Living Room</h3>
                </div>
                <div 
                  className={`mega-menu-item-horizontal ${activeCategory === 'dining-room' ? 'active' : ''}`}
                  onMouseEnter={() => handleCategoryHover('dining-room')}
                >
                  <h3>Dining Room</h3>
                </div>
                <div 
                  className={`mega-menu-item-horizontal ${activeCategory === 'bathroom' ? 'active' : ''}`}
                  onMouseEnter={() => handleCategoryHover('bathroom')}
                >
                  <h3>Bathroom</h3>
                </div>
                <div 
                  className={`mega-menu-item-horizontal ${activeCategory === 'bedroom' ? 'active' : ''}`}
                  onMouseEnter={() => handleCategoryHover('bedroom')}
                >
                  <h3>Bedroom</h3>
                </div>
                <div 
                  className={`mega-menu-item-horizontal ${activeCategory === 'decor' ? 'active' : ''}`}
                  onMouseEnter={() => handleCategoryHover('decor')}
                >
                  <h3>Decor</h3>
                </div>
                <div 
                  className={`mega-menu-item-horizontal ${activeCategory === 'garden' ? 'active' : ''}`}
                  onMouseEnter={() => handleCategoryHover('garden')}
                >
                  <h3>Garden</h3>
                </div>
              </div>
            </div>

            {/* Content Area (List + Image) */}
            <div className="mega-menu-details">
              {activeCategory && (
                <div className="category-content">
                  <div className="category-list">
                    <ul>
                      {activeCategory === 'living-room' && (
                        <>
                          <li>TV Stands</li>
                          <li>Coffee Tables</li>
                          <li>Console Tables</li>
                          <li>Bookcases</li>
                          <li>Sofas</li>
                          <li>Armchairs & Benches</li>
                          <li>Side Tables</li>
                          <li>Chests of Drawers</li>
                          <li>Mirrors</li>
                          <li>Decor</li>
                          <li>View all</li>
                        </>
                      )}
                      
                      {activeCategory === 'dining-room' && (
                        <>
                          <li>Sideboards</li>
                          <li>Dining Tables</li>
                          <li>Chairs</li>
                          <li>Cupboards</li>
                          <li>Kitchen Dressers and Cabinets</li>
                          <li>Mirrors</li>
                          <li>Decor</li>
                          <li>View all</li>
                        </>
                      )}

                      {activeCategory === 'bathroom' && (
                        <>
                          <li>Bathroom washbasin units</li>
                          <li>Compact Vanity units</li>
                          <li>Basins</li>
                          <li>Cupboards</li>
                          <li>Bathroom Cabinet</li>
                          <li>Shelves</li>
                          <li>Mirrors</li>
                          <li>Towel Rails</li>
                          <li>Decor</li>
                          <li>View all</li>
                        </>
                      )}

                      {activeCategory === 'bedroom' && (
                        <>
                          <li>Beds & Headboards</li>
                          <li>Bedside Tables</li>
                          <li>Chests of Drawers</li>
                          <li>Cupboards & Wardrobes</li>
                          <li>Console Tables</li>
                          <li>Bookcases</li>
                          <li>Office Desks</li>
                          <li>Kids Bedroom</li>
                          <li>Mirrors</li>
                          <li>Decor</li>
                          <li>View all</li>
                        </>
                      )}

                      {activeCategory === 'decor' && (
                        <>
                          <li>Home Decor</li>
                          <li>Storage</li>
                          <li>Vases & Candle Holders</li>
                          <li>Lamps</li>
                          <li>Mirrors</li>
                          <li>View all</li>
                        </>
                      )}

                      {activeCategory === 'garden' && (
                        <>
                          <li>Garden Tables</li>
                          <li>Garden Chairs</li>
                          <li>Lounge Sets</li>
                          <li>Garden Furniture Sets</li>
                          <li>Decor</li>
                          <li>View all</li>
                        </>
                      )}
                    </ul>
                  </div>
                  <div className="category-image">
                    <div className="image-placeholder">
                      <img 
                        src={categoryImages[activeCategory]} 
                        alt={activeCategory.replace('-', ' ')}
                        className="category-image-content"
                      />
                    </div>
                  </div>
                </div>
              )}

              {!activeCategory && (
                <div className="no-category-selected">
                  <p>Hover over a category to see products</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero section with video - Now below the header, with video playing in background */}
      <section className="hero">
        <video 
          className="brand-video"
          autoPlay 
          loop 
          muted
          playsInline
          poster="https://media.tikamoon.com/video/upload/f_auto/q_auto:best/w_1440/v1753278628/website/editorial/HP_video_marque_desk_UK"
        >
          <source 
            src="https://media.tikamoon.com/video/upload/f_auto:video/q_auto:best/w_1400/v1753278628/website/editorial/HP_video_marque_desk_UK" 
            type="video/mp4" 
          />
        </video>
        <div className="hero-content">
          <h3>An elegant signature</h3>
          <p>-15% off bathroom furniture* with code BATH125</p>
          {/* <p>CELEBRATE. SHARE. CONNECT.</p>
          <p>Our worlds</p> */}

<button className="shop-now-btn">Shop Now</button>
        </div>
      </section>
    </div>
  );
}

export default Header;