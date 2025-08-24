import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { css } from "@emotion/react";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

import useAxiosReducer from "@hooks/useAxiosReducer"
import CustomText from "@components/text/CustomText";
import type { MediaFiles } from "@models/api";
import { palette } from "@styles/palette";

const MainBanner = () => {
  const {data, error, loading} = useAxiosReducer<MediaFiles[]>(
    {
      url: 'http://localhost:8080/api/media/media/file/list?isUse=true&usageId=1',
      options: {method: 'GET'},
      dependencies: []
    }
  );

  if (error || loading) {
    return (<></>);
  }

  return (
    <div className="main-banner" css={mainCss}>
      <Swiper
        effect={'fade'}
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        modules={[Navigation, Autoplay]}
        navigation={true}
        scrollbar={{ draggable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      >
        {!data ? (
          <></>
        ) : data.map((file, index) => (
          <SwiperSlide key={file.id ?? index}>
            <div className="main-wrapper">
              <img src={`http://localhost:8080/${file.path}`} alt={`main image ${index + 1}`} />
              {file.content && (
                <CustomText 
                  className="main-text" 
                  size={'3xl'} 
                  color={palette.text[50]}
                >
                  {file.content}
                </CustomText>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

const mainCss = css`
  width: 100%;

  .swiper-button-next,
  .swiper-button-prev {
    color: ${palette.point[100]}
  }

  .main-wrapper {
    position: relative;

    .main-text {
      position: absolute;
      transform: translate(-50%, -50%);
      top: 50%;
      right: 8rem;
    }

    img {
      width: 100%;
      max-height: 88rem;
      object-fit: cover;
      display: block;
    }
  }
`

export default MainBanner