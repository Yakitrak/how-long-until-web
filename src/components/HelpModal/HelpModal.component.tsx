import React from 'react'
import { Button, Dialog, DialogContent, IconButton, Typography } from '@mui/material'
import GithubIcon from '@mui/icons-material/GitHub'
import CloseIcon from '@mui/icons-material/Close'
import './HelpModal.scss'
import { useThemeMode } from '../../common/ThemeContext'

interface HelpModalProps {
  open: boolean
  handleClose: () => void
}
const HelpModal = ({
  open,
  handleClose
}: HelpModalProps
): JSX.Element => {
  const { darkMode } = useThemeMode()

  return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullScreen
            data-testid={'help-modal'}
        >
            <DialogContent className={`help-modal ${darkMode ? 'dark' : 'light'}`}>
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{
                      position: 'absolute',
                      right: 8,
                      top: 8,
                      color: (theme) => theme.palette.grey[500]
                    }}
                >
                    <CloseIcon/>
                </IconButton>

                <div className={'about-info'}>
                    <Typography variant="h2" gutterBottom style={{ marginBottom: 40 }}>How it works</Typography>

                    <Typography variant="body1" gutterBottom>
                        Create a countdown timer for any <span className={'highlight'}>date and time</span>.
                        Add a custom <span className={'highlight'}>occasion</span> and pick a
                        theme to match. The countdown lives in the URL so you can
                        share it with friends or bookmark it. Visit the link anytime to
                        see <span className='highlight'>how long until</span> the event!
                    </Typography>

                    <Typography variant="body1" gutterBottom>
                        The app auto-detects themes from your occasion text (try &ldquo;birthday&rdquo; or &ldquo;christmas&rdquo;),
                        or you can pick one manually. Toggle dark mode with the icon in the top right.
                    </Typography>

                    <Button onClick={handleClose} variant="contained" size="large"> Create Now</Button>
                </div>

                <div className='about-info-corner'>
                    <Button href={'https://github.com/Yakitrak/how-long-until-web'} target={'_blank'}>
                        <IconButton aria-label="github">
                            <GithubIcon/>
                        </IconButton>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
  )
}

export default HelpModal
