const SideBarFooter = ({ text, ...buttonProps }) => {
  return (
    <div className="flex sticky top-[calc(100vh-48px-16px)] flex-col h-12 border-t px-2 border-stone-300 justify-end text-sm">
      {/* <div className="flex items-center justify-between"> */}
        {/* <div>
          <p className="font-bold">Enterprise</p>
          <p className="text-stone-500">Pay as you go</p>
        </div> */}

        <button
          type="button"
          {...buttonProps}
          className="px-2 py-2 font-medium bg-stone-200 hover:bg-stone-300 transition-colors rounded-lg"
        >
          {text}
        </button>
      {/* </div> */}
    </div>
  );
};

export default SideBarFooter;
