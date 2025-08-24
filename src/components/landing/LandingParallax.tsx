import CustomText from "@components/text/CustomText";
import { css } from "@emotion/react";
import useAxiosReducer from "@hooks/useAxiosReducer";
import type { MediaFiles } from "@models/api";
import { palette } from "@styles/palette";
import { alphaToHex } from "@utils/commons";

const LandingParallax = () => {
  const {data, error, loading} = useAxiosReducer<MediaFiles[]>(
    {
      url: 'http://localhost:8080/api/media/media/file/list?isUse=true&usageId=4',
      options: {method: 'GET'},
      dependencies: []
    }
  );

  if (error || loading || data?.length !== 1) {
    return (<></>);
  }

  return (
    <div className="landing-parallax" css={parallaxCss(`http://localhost:8080/${data[0].path}`)}>
      <div className="parallax-wrapper">
        <div className="parallax"/>
        <div className="parallax-body">
          <div className="main">

          </div>
          <div className="about-myself">
            <CustomText as='h2' size={'xl'} color={palette.accent[500]} weight='700' css={css`margin-top: 0;`}>
              About Myself
            </CustomText>
            <CustomText className="about-text" as='p' size={'m'} color={palette.text[700]} css={aboutTextCss}>
              <CustomText as='b' size={'l'} color={palette.text[700]} weight="600">전통, 창의성, 정체성.</CustomText><br/><br/>
              저는 기타 제작에 있어 항상 이 악기들에 집중합니다. 그 악기들 사이에서 기타라는 새로운 형태를 찾아내는 것이 제 과제입니다.<br/><br/>
              소리는 중요하지만, 그것은 당신과 기타, 그리고 나와 기타 사이의 관계의 일부일 뿐입니다. 소리는 정신적일 수도, 육체적일 수도, 지적인 것일 수도 있습니다. 유연하면서도 단순합니다.<br/><br/>
              그러므로 제가 만드는 기타는 각각 독특하고, 개인적이며, 개별적입니다.
            </CustomText>
          </div>
        </div>
      </div>
    </div>
  );
}

const parallaxCss = (url: string) => css`
  padding: 20rem 0;
  background: ${palette.background[200]};
  
  .parallax-wrapper {
    position: relative;
    height: 56rem;
  }

  .parallax {
    background-image: url('${url}');
    width: 100vw;
    height: 100%;
    background-attachment: fixed;
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
  }

  .parallax-body {
    position: absolute;
    transform: translate(-50%, -50%);
    top: 50%;
    left: 50%;
    
    .about-myself {
      padding: 2rem 4rem;
      width: 68rem;
      background: ${palette.primary[200] + alphaToHex(0.7)};
    }
  }
`

const aboutTextCss = css`
  margin: 0;
  text-align: left;
  line-height: 1.5;
`

export default LandingParallax;