import { Platform, TextStyle } from 'react-native';

/**
 * Returns typography style with Inter font family.
 * On Android, font weights are handled via separate font files.
 * On iOS, fontWeight property works with a single font family.
 */
export const getTypography = (
    fontSize: number, 
    fontWeight: TextStyle['fontWeight'] = '400'
): TextStyle => {
    
    if (Platform.OS === 'android') {
        // Android requires specific font files for each weight
        let fontFamily = 'Inter-Regular';
        
        switch (fontWeight) {
            case '100':
                fontFamily = 'Inter-Thin';
                break;
            case '200':
                fontFamily = 'Inter-ExtraLight';
                break;
            case '300':
                fontFamily = 'Inter-Light';
                break;
            case '400':
            case 'normal':
                fontFamily = 'Inter-Regular';
                break;
            case '500':
                fontFamily = 'Inter-Medium';
                break;
            case '600':
                fontFamily = 'Inter-SemiBold';
                break;
            case '700':
            case 'bold':
                fontFamily = 'Inter-Bold';
                break;
            case '800':
                fontFamily = 'Inter-ExtraBold';
                break;
            case '900':
                fontFamily = 'Inter-Black';
                break;
        }
        
        return {
            fontFamily,
            fontSize,
        };
    }
    
    // iOS handles fontWeight properly with a single font family
    return {
        fontFamily: 'Inter',
        fontSize,
        fontWeight,
    };
};

export const Typography = {
    get: (size: number, weight: TextStyle['fontWeight'] = '400') => 
        getTypography(size, weight),
};
