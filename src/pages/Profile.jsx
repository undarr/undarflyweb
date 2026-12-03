import GradientButton from '../components/GradientButton'
import Pill from '../components/Pill'
import { columns } from '../data/profile'

// Original columns trim their inner padding on phones so the three lists sit closer together.
const COLUMN_PADDING = ['max-md:pb-0', 'max-md:py-0', 'max-md:pt-0']

export default function Profile() {
  return (
    <>
      <section className="border-b-[3px] border-solid border-olive">
        <div className="mx-auto max-w-[1120px] px-5 pt-[51px]">
          {/* column-reverse below 992px: text first, photo underneath */}
          <div className="flex flex-col-reverse lg:flex-row">
            <div className="flex w-full flex-col items-center justify-end px-5 pt-5 lg:w-1/2">
              <img src="/images/pppic.png" alt="Ulfred Chan" className="h-[500px] max-w-full object-contain object-bottom" />
            </div>

            <div className="flex w-full flex-col items-center justify-center p-5 text-center lg:w-1/2 lg:items-start lg:text-left">
              <h2 className="mb-3 text-[35px]">Ulfred Chan (Undar Beyond)</h2>
              <p className="mb-[49.6px] text-justify">
                Ulfred (previously Undar), is a boy passionate in challenging himself into breaking his own comfort zone.
                When he was F2, he pursued for a happy life, but he changed his pursuit 1 year later when he was F3 and
                started pursuing a diverse, unique and extraordinary life, and broke his comfort zone by trying many
                extremes multiple times. Since F1, he has many diverse life achievements ranging from academics to
                extreme challenges, to coding projects, to music. In 2023, he created this website, Undarfly Universe,
                to document all his major and minor life stories.
              </p>
              <div className="flex w-full flex-col items-center md:flex-row lg:justify-start md:justify-center">
                <GradientButton href="https://drive.google.com/file/d/1rXFXgM2jIhSfG4ZwRo7pXlPULznfdR07/view?usp=sharing">
                  {'>'} View CV
                </GradientButton>
                <GradientButton href="https://github.com/undarr" className="md:ml-6">
                  {'>'} View GitHub
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 pt-[60px] pb-5 lg:pt-[33px] lg:pb-[120px]">
          <h2 className="mx-5 mb-3">Academic Achievements, Work Experiences and Projects</h2>
          <p className="mx-5 mb-9 md:mb-3">A brief view on my test results, grades ,work experiences and projects.</p>

          <div className="flex w-full flex-col lg:flex-row">
            {columns.map((col, i) => (
              <div
                key={col.title}
                className={`flex w-full flex-col items-center p-5 text-left lg:w-1/3 ${COLUMN_PADDING[i]} lg:pb-5 lg:pt-5`}
              >
                <h2 className="mx-5 mb-0 text-xl">{col.title}</h2>
                <ul className="flex w-full flex-col items-center">
                  {col.items.map((item, j) =>
                    item.kind === 'pill' ? (
                      <Pill key={j} color={item.color} large={item.size === 18} text={item.text} grade={item.grade} />
                    ) : (
                      <li key={j} className="text-center">
                        {item.text}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
