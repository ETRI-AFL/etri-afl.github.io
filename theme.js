const themeSelector = document.querySelector('#theme')
themeSelector.value = themeMode
themeSelector.onchange = () => {
  themeMode = themeSelector.value
  applyTheme()
  try {
    if (themeMode === 'auto') localStorage.removeItem('afl-theme')
    else localStorage.setItem('afl-theme', themeMode)
  } catch {
    // The current page still works when browser storage is disabled.
  }
}
