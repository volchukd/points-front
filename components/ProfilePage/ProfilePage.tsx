import React from 'react';

export function ProfilePage() {
  typeof localStorage !== 'undefined' ? localStorage.clear() : null;

  return (
    <p style={{ padding: '20px', fontFamily: 'Roboto' }}>Сценарий показа сброшен</p>
  );
}
