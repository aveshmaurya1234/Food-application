import React from 'react'

const Footer = () => {
  return (
    <footer style={styles.footer} className='bg-gray-300'>
      <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    padding: '0.3rem ',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: '#555',
  }
};

export default Footer


