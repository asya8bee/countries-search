import { Box, Drawer, Typography } from '@mui/material';
import type { ICountryShort } from '../../types';

interface Props {
    countries: ICountryShort[]
}

const Sidebar = ({ countries }: Props) => {
    return (
        <Drawer
            open
            variant="permanent"
            PaperProps={{ style: { width: 240, boxSizing: 'border-box' } }}
        >
            <Box style={{ padding: 16 }}>
                {countries.length ? (
                    countries.map((country) => (
                        <Typography key={country.alpha3Code} variant="body1">
                            {country.name}
                        </Typography>
                    ))
                ) : (
                    <Typography>Загрузка...</Typography>
                )}
            </Box>
        </Drawer>
    )
}

export default Sidebar